import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";

import Toast from "react-native-toast-message";

import {
  selectUser,
  selectIsAuthenticated,
} from "../../store/auth/auth.selector";

import { AppNavigator } from "./app.navigator";
import LoginScreen from "../../features/account/screens/login.screen";

export const Navigation = () => {
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  return (
    <>
      <NavigationContainer>
        {isAuthenticated ? <AppNavigator /> : <LoginScreen />}
      </NavigationContainer>
      <Toast />
    </>
  );
};
