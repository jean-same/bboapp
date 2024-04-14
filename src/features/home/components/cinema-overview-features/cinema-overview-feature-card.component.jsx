import React from "react";
import { Ionicons } from "@expo/vector-icons";

import {
  CardTouchableOpacity,
  CardContent,
  CardTitle,
  CardDescription,
  IconContainer,
  CustomIonicons,
  LockIcon,
  TextContainer,
} from "./cinema-overview-feature-card.styles";

export const CinemaOverviewFeatureCard = ({
  iconName,
  iconSize,
  title,
  description,
  disabled,
  hasRight,
}) => {
  const handleSectionPress = (sectionName) => {
    console.log(`Navigating to ${sectionName}`);
  };

  return (
    <CardTouchableOpacity
      key="reports"
      disabled={disabled}
      onPress={() => handleSectionPress(title)}
    >
      <CardContent>
        <IconContainer>
          <Ionicons
            name={iconName}
            color={disabled ? "#000" : "red"}
            size={iconSize}
          />
        </IconContainer>
        <TextContainer>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </TextContainer>
        {hasRight ? (
          <LockIcon name="lock-open" size={16} hasRight color={"red"} />
        ) : (
          <LockIcon name="lock-closed" size={16} hasRight color={"#000"} />
        )}
      </CardContent>
    </CardTouchableOpacity>
  );
};
