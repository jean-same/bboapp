import React, { useState } from "react";
import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import Toast from "toastify-react-native";
import moment from "moment";

import { selectUser } from "../../../store/auth/auth.selector";
import { selected } from "../../../store/cinema/cinema.selector";

import { colors } from "../../../infrastructure/theme/colors";

import { check, burn } from "../../../services/api/unit-cart.api";

import { ScreenTitle } from "../components/styles";

import {
  ScanScreenContainer,
  FillInputChoiceContainer,
  FillInputChoiceButton,
} from "../components/scan.styles";

import { CardInfoComponent } from "../components/card-info.component";
import { LoadingComponent } from "../components/loading.component";
import { ScannerComponent } from "../components/scanner.component";
import { ShowSuccessComponent } from "../components/show-success.component";
import { CardInputComponent } from "../components/card-input.component";

export const ScanScreen = () => {
  const [screenState, setScreenState] = useState("choice");
  const [inputData, setInputData] = useState("");
  const [showLoader, setShowLoader] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState("");
  const [cardInfo, setCardInfo] = useState({});

  const user = useSelector(selectUser);
  const cinemaSelected = useSelector(selected);

  const toastError = (errorMessage) => {
    Toast.error(errorMessage);
    setShowLoader(false);
  };

  const handleVerification = async () => {
    setShowLoader(true);
    setLoaderMessage("Vérification en cours...");

    try {
      const response = await check({
        cinemaId: cinemaSelected.id,
        cardNumber: inputData,
        token: user.token,
      });

      const formattedDateStartValidityDate = moment(
        response.data.startValidityDate
      ).format("DD MMMM yyyy HH:mm");
      const formattedDateEndValidityDate = moment(
        response.data.endValidityDate
      ).format("DD MMMM yyyy HH:mm");

      setCardInfo({
        cardNumber: response.data.cardNumber,
        categorie: response.data.category,
        validity: response,
        startValidityDate: formattedDateStartValidityDate,
        endValidityDate: formattedDateEndValidityDate,
      });

      setShowLoader(false);
    } catch (error) {
      setCardInfo({});
      setShowLoader(false);

      let errorMessage = "Une erreur s'est produite";

      switch (error.response.status) {
        case 401:
          errorMessage = "Connexion à l'API échouée";
          break;
        case 403:
          errorMessage = "Carte éxpirée";
          break;
        case 404:
          errorMessage = "Carte non trouvée";
          break;
        case 406:
          errorMessage = "Carte déjà utilisée";
          break;
      }

      toastError(errorMessage);
    }
  };

  const handleSubmit = async () => {
    setShowLoader(true);
    setLoaderMessage("Validation en cours...");

    try {
      await burn({
        cinemaId: cinemaSelected.id,
        cardNumber: inputData,
        token: user.token,
      });

      setShowLoader(false);
      setScreenState("success");
      setInputData("");
      setCardInfo({});
    } catch (error) {
      setShowLoader(false);
      setCardInfo({});

      let errorMessage = "Une erreur s'est produite";

      switch (error.response.status) {
        case 401:
          errorMessage = "Carte non valide";
          break;
        case 403:
          errorMessage = "Carte éxpirée";
          break;
        case 404:
          errorMessage = "Carte non trouvée";
          break;
        case 406:
          const usedDate = moment(error.response.data.usedDate).format(
            "DD MMMM yyyy à HH:mm"
          );
          errorMessage = `Carte déjà utilisée le ${usedDate}`;
          break;
      }

      toastError(errorMessage);
    }
  };

  const handleCancel = () => {
    setInputData("");
    setCardInfo({});
    setScreenState("choice");
  };

  const handleBarCodeScanned = (data) => {
    setInputData(data);
    setScreenState("input");
  };

  return (
    <ScrollView>
      <ScreenTitle>Validation des cartes unitaires</ScreenTitle>
      <ScanScreenContainer>
        <CardInfoComponent cardInfo={cardInfo} />
        {showLoader && <LoadingComponent message={loaderMessage} />}
        <FillInputChoiceContainer>
          {screenState === "choice" && (
            <>
              <FillInputChoiceButton
                icon="camera"
                mode="contained"
                onPress={() => setScreenState("scanner")}
                buttonColor={colors.brand.primary}
              >
                Scanner
              </FillInputChoiceButton>
              <FillInputChoiceButton
                icon="keyboard"
                mode="contained"
                buttonColor="#000"
                onPress={() => setScreenState("input")}
              >
                Saisir
              </FillInputChoiceButton>
            </>
          )}
        </FillInputChoiceContainer>
        {screenState === "scanner" && (
          <ScannerComponent
            onBarScanned={handleBarCodeScanned}
            setScreenState={setScreenState}
          />
        )}
        {screenState === "input" && !showLoader && (
          <CardInputComponent
            inputData={inputData}
            setInputData={setInputData}
            handleCancel={handleCancel}
            handleVerification={handleVerification}
            handleSubmit={handleSubmit}
          />
        )}
        {screenState === "success" && (
          <ShowSuccessComponent setScreenState={setScreenState} />
        )}
      </ScanScreenContainer>
    </ScrollView>
  );
};
