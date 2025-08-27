import React from "react";
import { Dimensions } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";
import ToastManager from "toastify-react-native";

import { selectIsAuthenticated } from "../../store/auth/auth.selector";

import { AppNavigator } from "./app.navigator";
import LoginScreen from "../../features/account/screens/login.screen";

export const Navigation = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const screenWidth = Dimensions.get("window").width;
  const width = screenWidth * 0.95;

  return (
    <>
      <NavigationContainer>
        {isAuthenticated ? <AppNavigator /> : <LoginScreen />}
      </NavigationContainer>
      <ToastManager height={95} width={width} />
    </>
  );
};
