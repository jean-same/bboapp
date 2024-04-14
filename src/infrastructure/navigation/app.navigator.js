import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
//import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import {
  selectUser,
  selectIsAuthenticated,
} from "../../store/auth/auth.selector";
import { isTokenValid } from "../../utils/jwt-utils";
import { logoutThunk } from "../../store/auth/auth.thunk";
import { colors } from "../theme/colors";

import HomeScreen from "../../features/home/screens/home.screen";
import { UserProfileScreen } from "../../features/profile/screens/user-profile.screen";

const Tab = createBottomTabNavigator();
//const Tab = createMaterialBottomTabNavigator();

const TAB_ICON = {
  Home: "home",
  Settings: "settings",
  Profile: "person",
};

const createScreenOptions = ({ route }) => {
  const iconName = TAB_ICON[route.name];
  return {
    tabBarIcon: ({ color }) => (
      <Ionicons name={iconName} color={color} size={26} />
    ),
    tabBarActiveTintColor: colors.brand.primary,
    tabBarInactiveTintColor: "gray",
    tabBarActiveBackgroundColor: colors.ui.tertiary,
    //headerShown: false,
    tabBarLabelPosition: "beside-icon",
    tabBarLabelStyle: {
      fontSize: 16,
    },
  };
};

const SettingsNavigator = () => {
  return null;
};

export const AppNavigator = ({ navigation }) => {
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const dispatch = useDispatch();

  return (
    <Tab.Navigator
      screenListeners={({ navigation }) => ({
        focus: (e) => {
          if (
            isAuthenticated &&
            user &&
            user.token &&
            !isTokenValid(user.token)
          ) {
            dispatch(logoutThunk());
          }
          console.log("focus");
        },
      })}
      screenOptions={createScreenOptions}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Settings" component={SettingsNavigator} />
      <Tab.Screen name="Profile" component={UserProfileScreen} />
    </Tab.Navigator>
  );
};
