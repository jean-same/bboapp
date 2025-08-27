import React, { useState, useEffect } from "react";
import { Dimensions } from "react-native";
import { useSelector } from "react-redux";
import { Button, Text, ActivityIndicator } from "react-native-paper";
import { BarChart } from "react-native-gifted-charts";
import { SvgXml } from "react-native-svg";
import Toast from "toastify-react-native";
import moment from "moment";
import "moment/locale/fr";
import "moment-timezone";

import { selectUser } from "../../../store/auth/auth.selector";
import { selected } from "../../../store/cinema/cinema.selector";

import { DateRangePickerComponent } from "../../../components/date/date-range-picker.component";
import { ScreenContainerComponent } from "../../../components/screen/screen-container.component";

import { colors } from "../../../infrastructure/theme/colors";

import { getScanCardReportPerPeriodForOneCinema } from "../../../services/api/unit-cart.api";

import {
  EmptyBoxContainer,
  EmptyBoxSvg,
  EmptyBoxText,
  ScreenTitle,
} from "../components/styles";
import {
  StatsScreenContainer,
  LoaderContainer,
  StatsScreenChartTitleContainer,
  StatsScreenChartTitle,
  StatsScreenChartContainer,
} from "../components/stats.styles";

const screenWidth = Dimensions.get("window").width;

const toastError = (errorMessage) => {
  Toast.error(errorMessage);
};

export const StatsScreen = () => {
  const today = moment().format("YYYY-MM-DD") + "T23:59:59";
  const twoWeeksAgo =
    moment().subtract(14, "days").startOf("day").format("YYYY-MM-DD") +
    "T00:00:00";

  const [startDate, setStartDate] = useState(twoWeeksAgo);
  const [endDate, setEndDate] = useState(today);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [maxValue, setMaxValue] = useState(0);
  const [cumulation, setCumulation] = useState(0);
  const [chartHeight, setChartHeight] = useState(300);
  const [errorMessage, setErrorMessage] = useState(null);

  const user = useSelector(selectUser);
  const cinemaSelected = useSelector(selected);

  const onConfirm = (selectedStartDate, selectedEndDate) => {
    const maxEndDate = moment(selectedStartDate).add(14, "days").toDate();

    if (moment(selectedEndDate).isAfter(maxEndDate)) {
      setEndDate(
        moment(selectedStartDate).add(14, "days").format("YYYY-MM-DD") +
          "T23:59:59"
      );
    } else {
      setEndDate(selectedEndDate);
    }

    setStartDate(selectedStartDate);
  };

  useEffect(() => {
    const getData = async () => {
      setLoading(true);

      try {
        const formattedStartDate =
          moment(startDate).format("YYYY-MM-DD") + " 00:00:00";
        const formattedEndDate =
          moment(endDate).format("YYYY-MM-DD") + " 23:59:59";

        const response = await getScanCardReportPerPeriodForOneCinema({
          cinemaId: cinemaSelected.id,
          token: user.token,
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        });

        const values = Object.values(response.data.period);
        const dates = Object.keys(response.data.period);

        setMaxValue(Math.max(...values));

        const newData = [];
        setCumulation(response.data.cumulation);

        values.forEach((value, index) => {
          if (value > 0) {
            newData.push({
              value: value,
              label: moment(dates[index]).format("DD MMMM"),
              frontColor: colors.brand.primary,
              sideColor: colors.bg.primary,
              topColor: colors.bg.primary,
              topLabelComponent: () => (
                <Text style={{ color: "#000", fontSize: 16, marginBottom: 2 }}>
                  {value}
                </Text>
              ),
            });
          }
        });

        setData(newData);
      } catch (error) {
        switch (error.response.status) {
          case 401:
            setErrorMessage("Erreur d'authentification");
            break;
          case 403:
            setErrorMessage("Accès refusé");
            break;
          case 404:
            setErrorMessage("Ressource non trouvée");
            break;
          case 500:
            setErrorMessage("Erreur interne du serveur");
            break;
          default:
            setErrorMessage("Erreur inconnue");
            break;
        }

        toastError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [startDate, endDate, cinemaSelected]);

  return (
    <>
      <ScreenContainerComponent>
        <ScreenTitle>Stats des cartes unitaires</ScreenTitle>
        <StatsScreenContainer>
          <Button
            onPress={() => setOpen(true)}
            uppercase={false}
            mode="contained-tonal"
            icon="calendar"
            buttonColor="#E0E0E0"
            style={{ borderRadius: 10, width: "100%" }}
          >
            <Text>
              Du {moment(startDate).format("DD MMMM YYYY")} au{" "}
              {moment(endDate).format("DD MMMM YYYY")}
            </Text>
          </Button>
          <DateRangePickerComponent
            startDate={startDate}
            endDate={endDate}
            onConfirm={onConfirm}
            open={open}
            setOpen={setOpen}
          />

          <StatsScreenChartContainer
            style={{
              width: screenWidth * 0.8,
              height: screenWidth * 1.5,
            }}
          >
            {loading ? (
              <LoaderContainer>
                <ActivityIndicator
                  animating={true}
                  size="large"
                  color={colors.bg.primary}
                />
              </LoaderContainer>
            ) : data.length > 0 ? (
              <>
                <StatsScreenChartTitleContainer>
                  <StatsScreenChartTitle>
                    Nombre total de validation entre le{" "}
                    {moment(startDate).format("DD MMMM YYYY")} et le{" "}
                    {moment(endDate).format("DD MMMM YYYY")} : {cumulation}
                  </StatsScreenChartTitle>
                </StatsScreenChartTitleContainer>
                <BarChart
                  //horizontal
                  showFractionalValue
                  rulesColor={colors.bg.primary}
                  noOfSections={4}
                  barBorderRadius={4}
                  //maxValue={maxValue}
                  dashGap={15}
                  data={data}
                  barWidth={40}
                  sideWidth={25}
                  width={screenWidth * 0.6}
                  height={chartHeight}
                  isAnimated
                  rotateLabel
                />
              </>
            ) : (
              <EmptyBoxContainer>
                <SvgXml xml={EmptyBoxSvg} width="120" height="120" />
                <EmptyBoxText>Aucun résultat</EmptyBoxText>
              </EmptyBoxContainer>
            )}
          </StatsScreenChartContainer>
        </StatsScreenContainer>
      </ScreenContainerComponent>
    </>
  );
};
