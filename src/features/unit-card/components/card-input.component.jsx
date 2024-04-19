import React from "react";

import { colors } from "../../../infrastructure/theme/colors";

import {
  CardInputContainer,
  CardInputText,
  CardInputButtonContainer,
  CardInputButton,
} from "./scan.styles";

export const CardInputComponent = ({
  inputData,
  setInputData,
  handleCancel,
  handleVerification,
  handleSubmit,
}) => {
  return (
    <CardInputContainer>
      <CardInputText
        label="Référence de carte"
        placeholder="Saisir le numéro de carte"
        value={inputData}
        onChangeText={(text) => setInputData(text)}
      />
      <CardInputButtonContainer>
        <CardInputButton
          buttonColor={colors.text.error}
          textColor="#fff"
          onPress={handleCancel}
        >
          Annuler
        </CardInputButton>
        <CardInputButton
          buttonColor={colors.text.secondary}
          textColor="#fff"
          onPress={handleVerification}
          disabled={!inputData}
        >
          Vérifier
        </CardInputButton>
        <CardInputButton
          buttonColor={colors.text.success}
          textColor="#fff"
          onPress={handleSubmit}
          disabled={!inputData}
        >
          Valider
        </CardInputButton>
      </CardInputButtonContainer>
    </CardInputContainer>
  );
};
