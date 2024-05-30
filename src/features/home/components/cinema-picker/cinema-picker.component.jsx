import React, { useMemo } from "react";
import { Picker } from "@react-native-picker/picker";

import { PickerContainer, StyledPicker } from "./cinema-picker.styles";

const screenRights = {
  unitcardscan: ["burnCard"],
  unitcarddetails: ["burnedCardReport"],
  unitcardstats: ["burnedCardReport"],
};

const filterCinemas = (cinemas, currentScreen, requiredRights) => {
  const lowercaseCurrentScreen = currentScreen.toLowerCase();
  const shouldFilter = lowercaseCurrentScreen !== "explorateur";

  return cinemas.filter((cinema) => {
    if (shouldFilter && cinema.rights) {
      return requiredRights.some((right) => cinema.rights[right]);
    }
    return true;
  });
};

const CinemaPicker = ({
  userCinemas,
  selectedCinema,
  handleCinemaChange,
  currentScreen,
  nestedScreenName,
}) => {
  const nestedScreen = nestedScreenName?.toLowerCase();
  const requiredRights = useMemo(
    () => screenRights[nestedScreen] || [],
    [nestedScreen]
  );

  const filteredCinemas = filterCinemas(
    userCinemas,
    currentScreen,
    requiredRights
  );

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

export { CinemaPicker };
export default CinemaPicker;
