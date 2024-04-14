import styled from "styled-components/native";
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const CardTouchableOpacity = styled(TouchableOpacity)`
  background-color: ${(props) => (props.disabled ? "#ccc" : "#fff")};
  border-radius: 5px 20px 5px 20px;
  padding: 15px;
  margin-bottom: 10px;
  margin-top: 10px;
  width: 90%;
  align-self: center;
  position: relative;
  elevation: ${(props) => (props.disabled ? 0 : 2)};
  box-shadow: ${(props) =>
    props.disabled ? "none" : "0 2px 3.84px rgba(0, 0, 0, 0.25)"};
`;

export const CardContent = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const IconContainer = styled.View`
  margin-right: 15px;
`;

export const CustomIonicons = styled(Ionicons)`
  color: ${(props) => (props.disabled ? "#666" : "#000")};
  font-size: ${(props) => props.size};
`;

export const LockIcon = styled(Ionicons)`
  position: absolute;
  top: 5px;
  right: 5px;
`;

export const TextContainer = styled.View`
  flex: 1;
`;

export const CardTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 5px;
`;

export const CardDescription = styled.Text`
  font-size: 16px;
  color: #666;
`;
