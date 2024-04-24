import React from "react";
import { View, ScrollView, FlatList } from "react-native";

import { CinemaOverviewFeatures } from "../components/cinema-overview-features/cinema-overview-features.component";

export const HomeScreen = ({ selectedCinema }) => {
  return (
    <FlatList
      data={[{ key: "cinemaOverviewFeatures" }]}
      renderItem={({ item }) => (
        <CinemaOverviewFeatures selectedCinema={selectedCinema} />
      )}
      keyExtractor={(item) => item.key}
    />
  );
};
