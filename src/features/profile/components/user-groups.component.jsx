import React, { useState, useEffect } from "react";
import { List } from "react-native-paper";

import { colors } from "../../../infrastructure/theme/colors";

export const UserGroupsComponent = ({ groups }) => {
  const [groupExpanded, setGroupExpanded] = useState(false);
  const primary = colors.brand.primary;

  return (
    <List.Accordion
      title="Groupes"
      description={`Nombre de groupe : (${groups.length})`}
      left={(props) => <List.Icon {...props} icon="grid" />}
      expanded={groupExpanded}
      theme={{ colors: { primary } }}
      onPress={() => setGroupExpanded(!groupExpanded)}
    >
      {groups.map((group) => (
        <List.Accordion
          key={group.id}
          title={group.name}
          style={{ marginBottom: 10 }}
        ></List.Accordion>
      ))}
    </List.Accordion>
  );
};
