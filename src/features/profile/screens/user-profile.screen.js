import React, { useContext, useCallback, useState } from "react";
import { TouchableOpacity } from "react-native";

import styled from "styled-components/native";
import { useDispatch, useSelector } from "react-redux";

import { List, Avatar } from "react-native-paper";
import Toast from "react-native-toast-message";

import { SafeArea } from "../../../components/utility/safe-area.component";

import { logoutThunk } from "../../../store/auth/auth.thunk";
import { selectUser } from "../../../store/auth/auth.selector";

const UserProfileItem = styled(List.Item)`
  padding: ${(props) => props.theme.space[3]};
`;
const AvatarContainer = styled.View`
  align-items: center;
`;

export const UserProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const toastSuccess = () => {
    Toast.show({
      type: "success",
      position: "top",
      text2: "Logout successful",
      visibilityTime: 4000,
      autoHide: true,
    });
  };

  handleLogout = () => {
    dispatch(logoutThunk());
    toastSuccess();
  };

  return (
    <SafeArea>
      <AvatarContainer>
        <Avatar.Icon size={180} icon="human" backgroundColor="#2182BD" />
      </AvatarContainer>

      <List.Section>
        <UserProfileItem
          title="Logout"
          left={(props) => <List.Icon {...props} color="black" icon="door" />}
          onPress={handleLogout}
        />
      </List.Section>
    </SafeArea>
  );
};
