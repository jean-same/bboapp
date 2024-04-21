import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { SegmentedButtons } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

import { ScanScreen } from "../../features/unit-card/screens/scan.screen";
import { DetailsScreen } from "../../features/unit-card/screens/details.screen";
import { StatsScreen } from "../../features/unit-card/screens/stats.screen";

import { setCurrentNestedScreenName } from "../../store/screen-name/nested-screen-name.reducer";
import { selected } from "../../store/cinema/cinema.selector";

const UnitCardStack = createStackNavigator();

const segments = [
  {
    value: "scan",
    label: "Scan",
    icon: "qrcode-scan",
    screenName: "UnitCardScan",
    disabledSelector: (cinema) => !cinema.rights.burnCard,
  },
  {
    value: "details",
    label: "Details",
    icon: "information",
    screenName: "UnitCardDetails",
    disabledSelector: (cinema) => !cinema.rights.burnedCardReport,
  },
  {
    value: "stats",
    label: "Stats",
    icon: "chart-bar",
    screenName: "UnitCardStats",
    disabledSelector: (cinema) => !cinema.rights.burnedCardReport,
  },
];

export const UnitCardNavigator = ({ route }) => {
  const [value, setValue] = React.useState("");
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const selectedCinema = useSelector(selected);

  useEffect(() => {
    setValue("scan");
    dispatch(setCurrentNestedScreenName("UnitCardScan"));
  }, []);

  const handleSegmentPress = (value, screenName) => {
    setValue(value);
    dispatch(setCurrentNestedScreenName(screenName));
    navigation.navigate(screenName);
  };

  return (
    <>
      <SegmentedButtons
        style={styles.container}
        value={value}
        onValueChange={(value) => {
          const segment = segments.find((segment) => segment.value === value);
          if (segment) {
            handleSegmentPress(value, segment.screenName);
          }
        }}
        buttons={segments.map((segment) => ({
          value: segment.value,
          label: segment.label,
          icon: segment.icon,
          checkedColor: "red",
          style: {
            backgroundColor: "#E0E0E0",
            borderWidth: 0,
          },
          labelStyle: { fontSize: 16 },
          disabled: segment.disabledSelector(selectedCinema),
        }))}
      />
      <UnitCardStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {segments.map((segment) => (
          <UnitCardStack.Screen
            key={segment.value}
            name={segment.screenName}
            component={
              segment.value === "scan"
                ? ScanScreen
                : segment.value === "details"
                ? DetailsScreen
                : StatsScreen
            }
            options={{ title: segment.label }}
          />
        ))}
      </UnitCardStack.Navigator>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    alignSelf: "center",
    marginTop: 10,
    width: "85%",
  },
});
