import React, { useState } from "react";
import { ActivityIndicator } from "react-native-paper";
import { SafeArea } from "../../../infrastructure/utility/safe-area.component";
import {
  LoginRoot,
  LoginContainer,
  LoginForm,
  LogoContainer,
  LogoImage,
  IconInputContainer,
  LoginInput,
  InputIcon,
  AuthButton,
} from "../components/login.styles";

import { useSelector } from "react-redux";

import { test } from "../../../store/test/test.selector";

import { colors } from "../../../infrastructure/theme/colors";

const LoginScreen = ({ navigation }) => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const testSelect = useSelector(test);

  console.log(testSelect.isTest);

  return (
    <LoginRoot>
      <SafeArea>
        <LogoContainer>
          <LogoImage />
        </LogoContainer>
        <LoginContainer>
          <LoginForm>
            <IconInputContainer>
              <InputIcon name="person-outline" size={18} />
              <LoginInput
                value={userName}
                onChangeText={(text) => setUserName(text)}
              />
            </IconInputContainer>
            <IconInputContainer>
              <InputIcon name="key" size={18} />
              <LoginInput secureTextEntry={true} value={password} />
            </IconInputContainer>
            {!showLoader ? (
              <AuthButton icon="lock-open-outline" mode="contained">
                Login
              </AuthButton>
            ) : (
              <ActivityIndicator
                animating={true}
                color={colors.brand.primary}
              />
            )}
          </LoginForm>
        </LoginContainer>
      </SafeArea>
    </LoginRoot>
  );
};

export default LoginScreen;
