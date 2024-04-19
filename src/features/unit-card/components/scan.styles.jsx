import styled from "styled-components/native";
import { Button, TextInput, ActivityIndicator } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../infrastructure/theme/colors";

export const ScanScreenTitle = styled.Text`
  font-size: 24px;
  margin-top: 30px;
  margin-bottom: 30px;
  align-self: center;
  font-weight: bold;
`;

export const ScanScreenContainer = styled.View`
  justify-content: center;
  align-self: center;
  border-radius: 10px;
  border-color: #ccc;
  border-width: 1px;
  width: 80%;
  margin-bottom: 10px;
  padding-bottom: 10px;
`;

export const CardInfoContainer = styled.View`
  padding: 15px;
  min-height: 200px;
  width: 300px;
`;

export const CardInfoContainerText = styled.View`
  flex-direction: row;
  align-items: center;
  margin-top: 10px;
  margin-bottom: 10px;
`;

export const CardInfoContainerTextIcon = styled(Ionicons)``;

export const CardInfoContainerTextContent = styled.Text`
  font-size: 18px;
  color: #333333;
  margin-left: 8px;
`;

export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const ScannerContainer = styled.View`
  flex: 1;
  align-self: center;
  width: 60%;
  aspect-ratio: 1;
`;

export const ScannerButtonContainer = styled.View`
  align-items: center;
`;

export const CardInputContainer = styled.View``;

export const CardInputText = styled(TextInput)`
  width: 300px;
  border-bottom-width: 1px;
  align-self: center;
  background-color: #fff;
`;

export const CardInputButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 10px;
`;

export const CardInputButton = styled(Button)`
  flex: 1;
  margin-horizontal: 8px;
`;

export const ShowSuccessContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const ShowSuccessText = styled.Text`
  font-size: 20px;
  font-weight: bold;
`;

export const ShowSuccessIcon = styled(Ionicons)`
  color: ${colors.text.success};
`;

export const ShowSuccessButton = styled(Button)`
  margin-top: 5px;
`;

export const FillInputChoiceContainer = styled.View`
  width: 60%;
  align-self: center;
`;

export const FillInputChoiceButton = styled(Button)`
  margin-top: 10px;
  margin-bottom: 10px;
`;
