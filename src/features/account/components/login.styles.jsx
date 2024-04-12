import styled, { css } from "styled-components/native";
import { StatusBar } from "react-native";
import { Button } from "react-native-paper";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../../infrastructure/theme/colors";

export const AuthContainer = styled.View`
  margin-top: 20px;
  height: 40px;
`;

export const AuthButton = styled(Button).attrs({
  buttonColor: colors.brand.primary,
})`
  padding: ${(props) => props.theme.space[0]};

  background-color: ${(props) => props.buttonColor};

  ${(props) =>
    props.disabled &&
    css`
      background-color: rgba(228, 0, 43, 0.5);
    `}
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
  margin-bottom: 0;
`;

export const LoginInput = styled.TextInput`
  background-color: transparent;
  border-bottom-width: 1px;
  border-bottom-color: #e0e0e0;
  color: #000;
  font-size: 16px;
  height: 40px;
  line-height: 40px;
  width: 90%;
`;

export const ErrorContainer = styled.View`
  width: 100%;
  align-items: center;
  align-self: center;
  background-color: ${colors.brand.primary};
  color: #fff;
  margin-top: ${(props) => props.theme.space[0]};
  border-radius: 0 0 4px 4px;
`;

export const ErrorText = styled.Text`
  color: #fff;
  font-size: ${(props) => props.theme.fontSizes.body};
`;
