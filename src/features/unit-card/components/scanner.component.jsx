import React from "react";
import { Button } from "react-native-paper";
import { QrCodeScannerComponent } from "./qr-code-scanner.component";
import { colors } from "../../../infrastructure/theme/colors";
import { ScannerContainer, ScannerButtonContainer } from "./scan.styles";

export const ScannerComponent = ({ onBarScanned, setScreenState }) => {
  return (
    <ScannerContainer>
      <QrCodeScannerComponent onBarCodeScanned={onBarScanned} />

      <ScannerButtonContainer>
        <Button
          buttonColor={colors.text.error}
          textColor="#fff"
          onPress={() => setScreenState("choice")}
        >
          Annuler
        </Button>
      </ScannerButtonContainer>
    </ScannerContainer>
  );
};
