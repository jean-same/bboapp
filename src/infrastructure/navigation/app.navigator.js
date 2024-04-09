import React from "react";
//import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../theme/colors";

//const Tab = createBottomTabNavigator();
const Tab = createMaterialBottomTabNavigator();

const TAB_ICON = {
  Home: "home",
  Settings: "settings",
};

const createScreenOptions = ({ route }) => {
  const iconName = TAB_ICON[route.name];
  return {
    tabBarIcon: ({ color }) => (
      <Ionicons name={iconName} color={color} size={26} />
    ),
  };
};

const RestaurantsNavigator = () => null;
const SettingsNavigator = () => null;

export const AppNavigator = () => (
  <Tab.Navigator
    initialRouteName="Home"
    shifting={true}
    labeled={false}
    barStyle={{
      backgroundColor: colors.brand.primary,
    }}
    activeColor={colors.brand.primary}
    inactiveColor="#A9A9A9"
    screenOptions={createScreenOptions}
  >
    <Tab.Screen name="Home" component={RestaurantsNavigator} />
    <Tab.Screen name="Settings" component={SettingsNavigator} />
  </Tab.Navigator>
);
