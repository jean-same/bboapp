import React from "react";
import { Text, ActivityIndicator } from "react-native";
import { colors } from "../../../infrastructure/theme/colors";
import { LoadingContainer } from "./scan.styles";

export const LoadingComponent = ({ message }) => {
  return (
    <LoadingContainer>
      <ActivityIndicator size="large" color={colors.brand.primary} />
      <Text>{message}</Text>
    </LoadingContainer>
  );
};
