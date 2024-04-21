import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { Picker } from "@react-native-picker/picker";

import { nestedScreenName } from "../../../../store/screen-name/nested-screen-name.selector";

import { PickerContainer, StyledPicker } from "./cinema-picker.styles";

const screenRights = {
  unitcardscan: ["burnCard"],
  unitcarddetails: ["burnedCardReport"],
  unitcardstats: ["burnedCardReport"],
};

const CinemaPicker = ({
  userCinemas,
  selectedCinema,
  handleCinemaChange,
  currentScreen,
}) => {
  const nestedScreen = useSelector(nestedScreenName)?.toLowerCase();
  const requiredRights = useMemo(
    () => screenRights[nestedScreen] || [],
    [nestedScreen]
  );

  const filteredCinemas = userCinemas.filter((cinema) => {
    const lowercaseCurrentScreen = currentScreen.toLowerCase();
    const shouldFilter = lowercaseCurrentScreen !== "explorateur";

    if (shouldFilter && cinema.rights) {
      return requiredRights.some((right) => cinema.rights[right]);
    }

    return true;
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
