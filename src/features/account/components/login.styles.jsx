import styled from "styled-components/native";
import { StatusBar } from "react-native";
import { Button } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../infrastructure/theme/colors";

export const AuthButton = styled(Button).attrs({
  buttonColor: colors.brand.primary,
})`
  padding: ${(props) => props.theme.space[0]};
`;

export const LoginRoot = styled.View`
  background-color: ${colors.brand.primary};
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const LogoContainer = styled.View`
  position: absolute;
  top: 0;
  width: 95%;
  align-items: center;
`;

export const LogoImage = styled.Image.attrs({
  source: require("../../../../assets/boostbilleteriecolor.png"),
})`
  flex: 1;
  z-index: 100;
  ${StatusBar.currentHeight && `margin-top: ${StatusBar.currentHeight}px`};
`;

export const LoginContainer = styled.View`
  background-color: #fff;
  border-radius: 5px;
  padding: 15px;
  width: 80%;
  max-width: 400px;
  margin-top: auto;
  margin-bottom: auto;
`;

export const LoginForm = styled.View`
  padding: 20px;
`;

export const IconInputContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const InputIcon = styled(Ionicons).attrs(({ name, size }) => ({
  name: name,
  size: size || 20,
  color: "black",
}))`
  margin-right: 10px;
  margin-bottom: 10px;
`;

export const LoginInput = styled.TextInput`
  margin-bottom: 20px;
  background-color: transparent;
  border-bottom-width: 1px;
  border-bottom-color: #e0e0e0;
  color: #000;
  font-size: 16px;
  height: 40px;
  line-height: 40px;
  width: 90%;
`;
