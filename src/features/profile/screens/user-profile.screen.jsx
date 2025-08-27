import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import { List, Avatar } from "react-native-paper";
import styled from "styled-components/native";
import { useDispatch, useSelector } from "react-redux";

import Toast from "toastify-react-native";

import { SafeArea } from "../../../components/utility/safe-area.component";

import { Text } from "../../../components/typography/text.component";
import { Spacer } from "../../../components/spacer/spacer.component";

import { colors } from "../../../infrastructure/theme/colors";

import { logoutThunk } from "../../../store/auth/auth.thunk";
import { selectUser } from "../../../store/auth/auth.selector";

import { UserCinemasComponent } from "../components/user-cinemas.component";
import { UserGroupsComponent } from "../components/user-groups.component";

const UserProfileItem = styled(List.Item)`
  padding: ${(props) => props.theme.space[3]};
`;
const AvatarContainer = styled.View`
  align-items: center;
`;

export const UserProfileScreen = ({ navigation }) => {
  const [userLabel, setUserLabel] = useState("U");
  const [fullName, setFullName] = useState("");

  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const cinemas = user.data?.cinemas || [];
  const groups = user.data?.groups || [];

  useEffect(() => {
    if (user.data.firstName && user.data.lastName) {
      setFullName(`${user.data.lastName} ${user.data.firstName}`);
      setUserLabel(`${user.data.firstName[0]}${user.data.lastName[0]}`);
    }
  }, [user.data]);

  handleLogout = () => {
    dispatch(logoutThunk());
    Toast.success("Déconnexion réussie");
  };

  return (
    <SafeArea>
      <AvatarContainer>
        <Avatar.Text
          size={180}
          label={userLabel}
          backgroundColor={colors.bg.primary}
        />
        <Spacer position="bottom" size="large">
          <Text variant="label"> {fullName} </Text>
        </Spacer>
      </AvatarContainer>

      <ScrollView>
        <Spacer position="bottom" size="large">
          <UserCinemasComponent cinemas={cinemas} />
        </Spacer>
        <Spacer position="bottom" size="large">
          <UserGroupsComponent groups={groups} />
        </Spacer>
      </ScrollView>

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
