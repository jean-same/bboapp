import React, { useMemo } from "react";
import { FlatList } from "react-native";
import { FadeInView } from "../../../../components/animations/fade.animation";
import { CinemaOverviewFeatureCard } from "./cinema-overview-feature-card.component";

const SECTION_CONFIG = [
  {
    title: "Carte unitaire",
    description: "Scanner, consulter et gérer les cartes unitaires.",
    rights: ["burnCard", "burnedCardReport"],
    iconName: "ticket",
    iconColor: "red",
    screenName: "UnitCardNavigator",
    developed: true,
  },
  {
    title: "Appli chiffres",
    description: "Consulter les performances de votre cinéma.",
    rights: ["statsApp"],
    iconName: "bar-chart-sharp",
    iconColor: "red",
  },
  {
    title: "Rapport de salles",
    description: "Consulter les rapports de salles.",
    rights: ["screenStatsReport"],
    iconName: "document-text",
    iconColor: "red",
  },
  {
    title: "Compatibilité",
    description: "Générer des rapports de compatibilité.",
    rights: ["accounting"],
    iconName: "calculator",
    iconColor: "red",
  },
];

export const CinemaOverviewFeatures = ({ selectedCinema }) => {
  const userRights = selectedCinema?.rights || {};

  const userSections = useMemo(() => {
    return SECTION_CONFIG.map((section) => {
      const hasRight = section.rights.some((right) => userRights[right]);
      const isDisabled = !(hasRight && section.developed);
      return {
        key: section.title,
        renderItem: () => (
          <FadeInView>
            <CinemaOverviewFeatureCard
              iconName={section.iconName}
              iconColor={section.iconColor}
              iconSize={66}
              title={section.title}
              description={section.description}
              screenName={section.screenName}
              disabled={isDisabled}
              hasRight={hasRight}
            />
          </FadeInView>
        ),
      };
    });
  }, [userRights]);

  return (
    <FlatList
      data={userSections}
      renderItem={({ item }) => item.renderItem()}
      keyExtractor={(item) => item.key}
    />
  );
};
