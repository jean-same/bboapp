import styled from "styled-components/native";
import { Picker } from "@react-native-picker/picker";

export const PickerContainer = styled.View`
  overflow: hidden;
  width: 90%;
  align-self: center;
`;

export const StyledPicker = styled(Picker)`
  height: 50px;
  width: 100%;
  color: #000;
`;
