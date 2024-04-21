import "react-native-gesture-handler";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import React from "react";
import { ThemeProvider } from "styled-components/native";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { Provider as PaperProvider } from "react-native-paper";

import { store, persistor } from "./src/store/store";

import { theme } from "./src/infrastructure/theme";
import { Navigation } from "./src/infrastructure/navigation";

store.dispatch({ type: "APP_INIT" });

export default function App() {
  return (
    <>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ThemeProvider theme={theme}>
            <PaperProvider>
              <Navigation />
            </PaperProvider>
          </ThemeProvider>
          <ExpoStatusBar style="auto" />
        </PersistGate>
      </Provider>
    </>
  );
}
