import React, { useState } from "react";
import { List } from "react-native-paper";

import { colors } from "../../../infrastructure/theme/colors";

export const UserCinemasComponent = ({ cinemas }) => {
  const [cinemaExpanded, setCinemaExpanded] = useState(false);
  const primary = colors.brand.primary;

  return (
    <List.Accordion
      title="Cinemas"
      description={`Nombre de cinema :  (${cinemas.length})`}
      left={(props) => <List.Icon {...props} icon="film" />}
      expanded={cinemaExpanded}
      theme={{ colors: { primary } }}
      onPress={() => setCinemaExpanded(!cinemaExpanded)}
    >
      {cinemas.map((cinema) => (
        <List.Accordion
          key={cinema.id}
          title={cinema.title}
          description={`Ville: ${cinema.city}`}
          style={{ marginBottom: 10 }}
        ></List.Accordion>
      ))}
    </List.Accordion>
  );
};
