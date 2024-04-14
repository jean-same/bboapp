import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { View, StyleSheet, ScrollView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { selectUser } from "../../../store/auth/auth.selector";

import { CinemaOverviewFeatures } from "../components/cinema-overview-features/cinema-overview-features.component";

const HomeScreen = () => {
  const [userCinemas, setUserCinemas] = useState([]);
  const [selectedCinema, setSelectedCinema] = useState(null);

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
    <View>
      <ScrollView>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCinema}
            onValueChange={(itemValue, itemIndex) =>
              handleCinemaChange(itemValue)
            }
            style={styles.picker}
          >
            {userCinemas.map((cinema) => (
              <Picker.Item
                key={cinema.id}
                label={cinema.title}
                value={cinema}
              />
            ))}
          </Picker>
        </View>
        <CinemaOverviewFeatures selectedCinema={selectedCinema} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderWidth: 0,
    borderBottomWidth: 1,
    overflow: "hidden",
    width: "90%",
    alignSelf: "center",
  },
  picker: {
    height: 50,
    width: "100%",
    color: "#000",
  },
});

export default HomeScreen;
