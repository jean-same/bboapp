import React, { useEffect } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { SegmentedButtons } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

import { ScanScreen } from "../../features/unit-card/screens/scan.screen";
import { DetailsScreen } from "../../features/unit-card/screens/details.screen";
import { StatsScreen } from "../../features/unit-card/screens/stats.screen";

import { colors } from "../../infrastructure/theme/colors";

const UnitCardStack = createStackNavigator();

export const UnitCardNavigator = ({ route }) => {
  const [value, setValue] = React.useState("");
  const navigation = useNavigation();

  useEffect(() => {
    setValue("scan");
  }, []);

  const handleSegmentPress = (value) => {
    setValue(value);

    switch (value) {
      case "scan":
        navigation.navigate("UnitCardScan");
        console.log("scan");
        break;
      case "details":
        navigation.navigate("UnitCardDetails");
        console.log("details");
        break;
      case "stats":
        navigation.navigate("UnitCardStats");
        console.log("stats");
        break;
      default:
        break;
    }
  };

  return (
    <>
      <SegmentedButtons
        style={styles.container}
        value={value}
        onValueChange={handleSegmentPress}
        //onValueChange={setValue}
        buttons={[
          {
            value: "scan",
            label: "Scan",
            icon: "qrcode-scan",
            checkedColor: "red",
            style: {
              backgroundColor: "rgba(228, 0, 43, 0.1)",
              borderWidth: 0,
            },
            labelStyle: { fontSize: 16 },
          },
          {
            value: "details",
            label: "Details",
            icon: "information",
            checkedColor: "red",
            style: {
              backgroundColor: "rgba(228, 0, 43, 0.1)",
              borderWidth: 0,
              //borderColor: "red",
            },
            labelStyle: { fontSize: 16 },
          },
          {
            value: "stats",
            label: "Stats",
            icon: "chart-bar",
            checkedColor: "red",
            style: {
              backgroundColor: "rgba(228, 0, 43, 0.1)",
              borderWidth: 0,
            },
            labelStyle: { fontSize: 16 },
          },
        ]}
      />
      <UnitCardStack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <UnitCardStack.Screen
          name="UnitCardScan"
          component={ScanScreen}
          options={{ title: "Scan" }}
        />
        <UnitCardStack.Screen
          name="UnitCardDetails"
          component={DetailsScreen}
          options={{ title: "Details" }}
        />
        <UnitCardStack.Screen
          name="UnitCardStats"
          component={StatsScreen}
          options={{ title: "Stats" }}
        />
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
