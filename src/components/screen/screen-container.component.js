import React from "react";
import { ScrollView } from "react-native";
import { ScreenContainer } from "./screen-container.styles";

export const ScreenContainerComponent = ({ children }) => {
  return (
    <ScrollView>
      <ScreenContainer>{children}</ScreenContainer>
    </ScrollView>
  );
};
