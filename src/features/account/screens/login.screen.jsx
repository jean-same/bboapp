import React, { useEffect, useState } from "react";
import { ActivityIndicator } from "react-native-paper";
import { useForm, Controller } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";

import { SafeArea } from "../../../components/utility/safe-area.component";
import {
  LoginRoot,
  LoginContainer,
  LoginForm,
  LogoContainer,
  LogoImage,
  IconInputContainer,
  LoginInput,
  InputIcon,
  AuthContainer,
  AuthButton,
  ErrorContainer,
  ErrorText,
} from "../components/login.styles";

import { loginThunk } from "../../../store/auth/auth.thunk";
import { reset } from "../../../store/auth/auth.reducer";
import { selectError } from "../../../store/auth/auth.selector";

import { colors } from "../../../infrastructure/theme/colors";

import {
  selectUser,
  selectIsAuthenticated,
} from "../../../store/auth/auth.selector";

const validationSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const LoginScreen = ({ navigation }) => {
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  const error = useSelector(selectError);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const toastSuccess = () => {
    Toast.show({
      type: "success",
      position: "top",
      text2: "Login successful",
      visibilityTime: 4000,
      autoHide: true,
    });

    setShowLoader(false);
  };

  const toastError = (errorMessage) => {
    Toast.show({
      type: "error",
      position: "top",
      text2: errorMessage,
      visibilityTime: 4000,
      autoHide: true,
    });

    setShowLoader(false);
  };

  useEffect(() => {
    if (error) {
      toastError(error);
      dispatch(reset());
    }
  }, [error]);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onChange",
  });

  const onSubmit = (data) => {
    setShowLoader(true);
    dispatch(loginThunk(data)).then((result) => {
      if (result.payload && result.payload.token) {
        toastSuccess();
      }
    });
  };

  return (
    <LoginRoot>
      <SafeArea>
        <LogoContainer>
          <LogoImage />
        </LogoContainer>
        <LoginContainer>
          <LoginForm>
            <Controller
              control={control}
              name="email"
              defaultValue="techfr@boxoffice.com"
              render={({ field }) => (
                <>
                  <IconInputContainer>
                    <InputIcon name="person-outline" size={18} />
                    <LoginInput
                      value={field.value}
                      onChangeText={field.onChange}
                    />
                  </IconInputContainer>
                  <ErrorContainer>
                    {errors.email && (
                      <ErrorText>{errors.email.message}</ErrorText>
                    )}
                  </ErrorContainer>
                </>
              )}
            />
            <Controller
              control={control}
              name="password"
              defaultValue="Uy6@H7@rn8g4Y@"
              render={({ field }) => (
                <>
                  <IconInputContainer>
                    <InputIcon name="key" size={18} />
                    <LoginInput
                      secureTextEntry
                      value={field.value}
                      onChangeText={field.onChange}
                    />
                  </IconInputContainer>
                  <ErrorContainer>
                    {errors.password && (
                      <ErrorText>{errors.password.message}</ErrorText>
                    )}
                  </ErrorContainer>
                </>
              )}
            />
            <AuthContainer>
              {!showLoader ? (
                <AuthButton
                  onPress={handleSubmit(onSubmit)}
                  icon="lock-open-outline"
                  mode="contained"
                  disabled={!isValid}
                >
                  Login
                </AuthButton>
              ) : (
                <ActivityIndicator
                  animating={true}
                  color={colors.brand.primary}
                />
              )}
            </AuthContainer>
          </LoginForm>
        </LoginContainer>
      </SafeArea>
    </LoginRoot>
  );
};

export default LoginScreen;
