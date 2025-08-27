import React, { useEffect, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createStackNavigator } from "@react-navigation/stack";
import {
  getFocusedRouteNameFromRoute,
  useFocusEffect,
} from "@react-navigation/native";

import { SafeArea } from "../../components/utility/safe-area.component";
import CinemaPicker from "../../features/home/components/cinema-picker/cinema-picker.component";

import { selectUser } from "../../store/auth/auth.selector";
import { setSelected } from "../../store/cinema/cinema.reducer";
import { setCurrentNestedScreenName } from "../../store/screen-name/nested-screen-name.reducer";
import { nestedScreenName } from "../../store/screen-name/nested-screen-name.selector";

import { HomeScreen } from "../../features/home/screens/home.screen";

import { UnitCardNavigator } from "./unit-card.navigator";

const HomeStack = createStackNavigator();

export const HomeNavigator = ({ route }) => {
  const [userCinemas, setUserCinemas] = useState([]);
  const [selectedCinema, setSelectedCinema] = useState(null);

  const dispatch = useDispatch();

  const currentScreen = getFocusedRouteNameFromRoute(route) ?? "Explorateur";

  const user = useSelector(selectUser);
  const currentNestedScreenName = useSelector(nestedScreenName);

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
    dispatch(setSelected(cinema));
  };

  useFocusEffect(
    useCallback(() => {
      if (currentScreen === "Explorateur") {
        dispatch(setCurrentNestedScreenName(null));
        return () => {};
      }
    }, [currentScreen])
  );

  return (
    <SafeArea>
      <CinemaPicker
        userCinemas={userCinemas}
        selectedCinema={selectedCinema}
        handleCinemaChange={handleCinemaChange}
        currentScreen={currentScreen}
        nestedScreenName={currentNestedScreenName}
      />
      <HomeStack.Navigator
        screenOptions={{
          headerStyle: {
            height: 80,
          },
        }}
      >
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
