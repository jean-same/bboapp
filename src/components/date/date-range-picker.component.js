import React from "react";
import { DatePickerModal, registerTranslation } from "react-native-paper-dates";
import { DefaultTheme, Provider as PaperProvider } from "react-native-paper";
import moment from "moment";
import "moment/locale/fr";

import { colors } from "../../infrastructure/theme/colors";

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.brand.primary,
    primaryContainer: colors.bg.light,
  },
};

export const DateRangePickerComponent = ({
  startDate,
  endDate,
  onConfirm,
  open,
  setOpen,
  validRange = null,
}) => {
  const adjustTime = (date, isEndOfDay = false) => {
    return (
      moment(date).format("YYYY-MM-DD") +
      (isEndOfDay ? "T23:59:59" : "T00:00:00")
    );
  };

  const onDismiss = () => {
    setOpen(false);
  };

  const onConfirmInternal = ({ startDate, endDate }) => {
    const adjustedStartDate = adjustTime(startDate);
    const adjustedEndDate = adjustTime(endDate, true);

    setOpen(false);
    onConfirm(adjustedStartDate, adjustedEndDate);
  };

  const onChange = ({ startDate, endDate }) => {
    if (startDate && endDate) {
      const adjustedStartDate = adjustTime(startDate);
      const adjustedEndDate = adjustTime(endDate, true);

      onConfirm(adjustedStartDate, adjustedEndDate);
      setOpen(false);
    }
  };

  if (!validRange) {
    validRange = {
      endDate: moment().toDate(),
    };
  }

  registerTranslation("fr", {
    ok: "Confirmer",
    cancel: "Annuler",
    clear: "Effacer",
    today: "Aujourd'hui",
    backAction: "Retour",
    close: "Fermer",
    typeInDate: "Entrez une date",
    calendar: "Calendrier",
    showCalendarLabel: "Afficher le calendrier",
    selectDate: "Sélectionner une date",
    startDate: "Date de début",
    endDate: "Date de fin",
    selectRange: "Sélectionner une période",
    startLabel: "Du",
    endLabel: "au",
    selectTime: "Sélectionner une heure",
    timePickerTitle: "Heure",
    timePickerHint: "Sélectionner une heure",
    save: "Confirmer",
  });

  return (
    <PaperProvider theme={theme}>
      <DatePickerModal
        locale="fr"
        mode="range"
        visible={open}
        onDismiss={onDismiss}
        startDate={moment(startDate).toDate()}
        endDate={moment(endDate).toDate()}
        onConfirm={onConfirmInternal}
        onChange={onChange}
        inputEnabled={true}
        closeIcon="close"
        editIcon="pencil"
        calendarIcon="calendar"
        presentationStyle="pageSheet"
        validRange={validRange}
      />
    </PaperProvider>
  );
};
