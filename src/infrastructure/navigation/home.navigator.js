import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  createStackNavigator,
  TransitionPresets,
} from "@react-navigation/stack";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";

import { SafeArea } from "../../components/utility/safe-area.component";

import { selectUser } from "../../store/auth/auth.selector";

import CinemaPicker from "../../features/home/components/cinema-picker/cinema-picker.component";

import { HomeScreen } from "../../features/home/screens/home.screen";

import { UnitCardNavigator } from "./unit-card.navigator";

const HomeStack = createStackNavigator();

export const HomeNavigator = ({ route }) => {
  const [userCinemas, setUserCinemas] = useState([]);
  const [selectedCinema, setSelectedCinema] = useState(null);

  const currentScreen = getFocusedRouteNameFromRoute(route) ?? "Explorateur";

  const user = useSelector(selectUser);

  useEffect(() => {
    if (user) {
      const userData = user.data;
      const cinemas = userData.cinemas;
      setUserCinemas(cinemas);

      if (cinemas.length === 1) {
        setSelectedCinema(cinemas[0].id);
      }
    }
  }, [user]);

  const handleCinemaChange = (cinema) => {
    setSelectedCinema(cinema);
  };

  return (
    <SafeArea>
      <CinemaPicker
        userCinemas={userCinemas}
        selectedCinema={selectedCinema}
        handleCinemaChange={handleCinemaChange}
        currentScreen={currentScreen}
      />
      <HomeStack.Navigator>
        <HomeStack.Screen name="Explorateur">
          {(props) => <HomeScreen {...props} selectedCinema={selectedCinema} />}
        </HomeStack.Screen>
        <HomeStack.Screen
          name="UnitCardNavigator"
          component={UnitCardNavigator}
          options={{ title: "Carte unitaire" }}
        />
      </HomeStack.Navigator>
    </SafeArea>
  );
};
