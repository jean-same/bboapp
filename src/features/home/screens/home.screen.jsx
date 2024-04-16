import React from "react";
import { View, ScrollView } from "react-native";

import { CinemaOverviewFeatures } from "../components/cinema-overview-features/cinema-overview-features.component";

export const HomeScreen = ({ selectedCinema }) => {
  console.log("selectedCinema", selectedCinema);
  return (
    <View>
      <ScrollView>
        <CinemaOverviewFeatures selectedCinema={selectedCinema} />
      </ScrollView>
    </View>
  );
};
