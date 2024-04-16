import React from "react";
import { Picker } from "@react-native-picker/picker";

import { PickerContainer, StyledPicker } from "./cinema-picker.styles";

const screenRights = {
  unitcardnavigator: ["burnCard", "burnedCardReport"],
};

const CinemaPicker = ({
  userCinemas,
  selectedCinema,
  handleCinemaChange,
  currentScreen,
}) => {
  const filteredCinemas = userCinemas.filter((cinema) => {
    const requiredRights = screenRights[currentScreen];

    currentScreen = currentScreen.toLowerCase();
    const shouldFilter = currentScreen !== "explorateur";

    if (shouldFilter && cinema.rights && requiredRights) {
      return requiredRights.some((right) => cinema.rights[right]);
    }

    return userCinemas;
  });

  return (
    <PickerContainer>
      <StyledPicker
        selectedValue={selectedCinema}
        onValueChange={(itemValue, itemIndex) => handleCinemaChange(itemValue)}
      >
        {filteredCinemas.map((cinema) => (
          <Picker.Item key={cinema.id} label={cinema.title} value={cinema} />
        ))}
      </StyledPicker>
    </PickerContainer>
  );
};

export default CinemaPicker;
