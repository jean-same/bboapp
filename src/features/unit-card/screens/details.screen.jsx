import React, { useState, useEffect } from "react";
import { View } from "react-native";
import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import { Button, ActivityIndicator, Text } from "react-native-paper";
import Toast from "toastify-react-native";
import moment from "moment";
import "moment/locale/fr";
import "moment-timezone";
import { Ionicons } from "@expo/vector-icons";
import { selectUser } from "../../../store/auth/auth.selector";
import { selected } from "../../../store/cinema/cinema.selector";

import { colors } from "../../../infrastructure/theme/colors";

import { DetailsDataTableComponent } from "../components/details-data-table.component";

import { ScreenContainerComponent } from "../../../components/screen/screen-container.component";

import {
  DetailsScreenTitle,
  DetailsScreenContainer,
  LoaderContainer,
} from "../components/details.styles";
import { DateRangePickerComponent } from "../../../components/date/date-range-picker.component";

import { getScanReportCardDetails } from "../../../services/api/unit-cart.api";

const toastError = (errorMessage) => {
  Toast.error(errorMessage);
};

export const DetailsScreen = () => {
  const today = moment().format("YYYY-MM-DD") + "T23:59:59";
  const oneMonthAgo =
    moment().subtract(1, "month").startOf("day").format("YYYY-MM-DD") +
    "T00:00:00";

  const [startDate, setStartDate] = useState(oneMonthAgo);
  const [endDate, setEndDate] = useState(today);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const user = useSelector(selectUser);
  const cinemaSelected = useSelector(selected);

  let errorMessage = null;

  const getData = async () => {
    setLoading(true);

    try {
      const formattedStartDate =
        moment(startDate).format("YYYY-MM-DD") + " 00:00:00";
      const formattedEndDate =
        moment(endDate).format("YYYY-MM-DD") + " 23:59:59";

      const response = await getScanReportCardDetails({
        cinemaId: cinemaSelected.id,
        token: user.token,
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      });

      setData(response.data);
    } catch (error) {
      switch (error.response.status) {
        case 401:
          errorMessage = "Erreur d'authentification";
          break;
        case 403:
          errorMessage = "Accès refusé";
          break;
        case 404:
          errorMessage = "Ressource non trouvée";
          break;
        case 500:
          errorMessage = "Erreur interne du serveur";
          break;
        default:
          errorMessage = "Erreur inconnue";
          break;
      }

      toastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const onConfirm = (startDate, endDate) => {
    setStartDate(startDate);
    setEndDate(endDate);
  };

  useEffect(() => {
    getData();
  }, [startDate, endDate, cinemaSelected]);

  return (
    <ScrollView>
      <ScreenContainerComponent>
        <DetailsScreenTitle>Details des cartes scannées</DetailsScreenTitle>
        <DetailsScreenContainer>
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
          {loading ? (
            <LoaderContainer>
              <ActivityIndicator
                animating={true}
                size="large"
                color={colors.bg.primary}
              />
            </LoaderContainer>
          ) : (
            <DetailsDataTableComponent data={data} />
          )}
        </DetailsScreenContainer>
      </ScreenContainerComponent>
    </ScrollView>
  );
};
