import React from "react";
import { Ionicons } from "@expo/vector-icons";

import {
  CardInfoContainer,
  CardInfoContainerText,
  CardInfoContainerTextIcon,
  CardInfoContainerTextContent,
} from "./scan.styles";

export const CardInfoComponent = ({ cardInfo }) => {
  return (
    <CardInfoContainer>
      {Object.keys(cardInfo).length > 0 && (
        <>
          <CardInfoContainerText>
            <CardInfoContainerTextIcon name="ticket" size={24} color="black" />
            <CardInfoContainerTextContent>
              {cardInfo.cardNumber}
            </CardInfoContainerTextContent>
          </CardInfoContainerText>

          <CardInfoContainerText>
            <CardInfoContainerTextIcon
              name="pricetag-outline"
              size={24}
              color="black"
            />
            <CardInfoContainerTextContent>
              {cardInfo.categorie}
            </CardInfoContainerTextContent>
          </CardInfoContainerText>

          <CardInfoContainerText>
            <CardInfoContainerTextIcon
              name="calendar-outline"
              size={24}
              color="black"
            />
            <CardInfoContainerTextContent>
              {cardInfo.startValidityDate}
            </CardInfoContainerTextContent>
          </CardInfoContainerText>

          <CardInfoContainerText>
            <CardInfoContainerTextIcon
              name="calendar-number-outline"
              size={24}
              color="black"
            />
            <CardInfoContainerTextContent>
              {cardInfo.endValidityDate}
            </CardInfoContainerTextContent>
          </CardInfoContainerText>
        </>
      )}
    </CardInfoContainer>
  );
};
