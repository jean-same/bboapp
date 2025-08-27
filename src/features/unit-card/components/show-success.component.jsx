import React from "react";

import { colors } from "../../../infrastructure/theme/colors";
import {
  ShowSuccessContainer,
  ShowSuccessText,
  ShowSuccessIcon,
  ShowSuccessButton,
} from "./scan.styles";

export const ShowSuccessComponent = ({ setScreenState }) => {
  return (
    <ShowSuccessContainer>
      <ShowSuccessIcon name="checkmark-circle" size={100} />
      <ShowSuccessText>Carte validée avec succès</ShowSuccessText>
      <ShowSuccessButton
        buttonColor={colors.text.success}
        textColor="#fff"
        onPress={() => setScreenState("choice")}
      >
        OK
      </ShowSuccessButton>
    </ShowSuccessContainer>
  );
};
