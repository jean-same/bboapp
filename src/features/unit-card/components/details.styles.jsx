import styled from "styled-components/native";

export const emptyBoxSvg = `
<svg version="1.1" id="Calque_1"
    xmlns="http://www.w3.org/2000/svg" x="0" y="0" viewBox="0 0 116 124.5" style="enable-background:new 0 0 116 124.5" xml:space="preserve">
    <g id="Calque_1_00000032613546504401201490000003475607670387785625_">
        <path fill="#8a8a8a" d="m0 90.7 58-33.8V0L0 33.8z"/>
        <path fill="#8a8a8a" style="opacity:.5;fill:#8a8a8a;enable-background:new" d="m0 90.7 58-33.8V0L0 33.8z"/>
        <path fill="#656565" d="m0 90.7 58-33.8 57.9 33.8L58 124.5z"/>
        <path fill="#8a8a8a" d="M115.9 90.7 58 56.9V0l57.9 33.8z"/>
        <path fill="#b4b4b4" d="M0 33.8v56.9l58 33.8V67.6L0 33.8zm37.8 35c0 1.7-1.2 2.4-2.7 1.6l-12.2-7.1c-1.6-1-2.6-2.8-2.7-4.7v-1c0-1.7 1.2-2.4 2.7-1.5l12.1 7c1.6 1 2.6 2.8 2.7 4.7l.1 1zM58 67.6v56.9l58-33.8V33.8L58 67.6zm39-9c-.1 1.9-1.1 3.6-2.7 4.7L82 70.4c-1.5.9-2.7.2-2.7-1.6v-1c.1-1.9 1.1-3.7 2.7-4.7L94.3 56c1.5-.9 2.7-.2 2.7 1.5v1.1z"/>
        <path fill="#c4c4c4" d="M0 33.8 58 0v1.5L2.1 33.8z"/>
        <path fill="#d7d7d7" d="M58 1.5V0l57.9 33.8-2.7-.1z"/>
        <path fill="#c4c4c4" d="m113.2 33.7 2.7.1L58 67.6V66z"/>
        <path fill="#d7d7d7" d="M58 67.6V66L2.1 33.8H0z"/>
        <path fill="#8a8a8a" d="m35 70.4-12.2-7.1c-1.6-1-2.6-2.8-2.7-4.7v-1c0-.5.1-1 .4-1.4-.7.2-1.1.8-1.1 1.9v1c.1 1.9 1.1 3.7 2.7 4.7l12.2 7.1c.7.6 1.7.5 2.3-.2-.5.1-1.1 0-1.6-.3z"/>
        <path fill="#c4c4c4" d="M96.7 56.3c.2.4.3.8.3 1.2v1c-.1 1.9-1.1 3.6-2.7 4.7L82 70.4c-.5.4-1.2.5-1.9.2.4.7 1.3.9 2.4.3l12.2-7.1c1.6-1 2.6-2.8 2.7-4.7v-1c.2-.7-.1-1.4-.7-1.8z"/>
        <path fill="#656565" d="M102.2 72.2c-.1 1.1-.6 2-1.5 2.6L80.9 86c-.8.5-1.5.1-1.5-.9.1-1.1.6-2 1.5-2.6l19.9-11.2c.8-.5 1.4-.1 1.4.9zM102.2 78.8c-.1 1.1-.6 2-1.5 2.6L80.9 92.7c-.8.5-1.5.1-1.5-.9 0-1.1.6-2 1.5-2.6l19.9-11.3c.8-.4 1.4 0 1.4.9zM102.2 85.5c-.1 1.1-.6 2-1.5 2.6L80.9 99.4c-.8.5-1.5.1-1.5-.9.1-1.1.6-2 1.5-2.6l19.9-11.3c.8-.5 1.4-.1 1.4.9z"/>
    </g>
</svg>
`;

export const EmptyBoxContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: 200px;
`;

export const EmptyBoxText = styled.Text`
  margin-top: 15px;
`;

export const DetailsScreenTitle = styled.Text`
  font-size: 24px;
  margin-top: 30px;
  margin-bottom: 30px;
  align-self: center;
  font-weight: bold;
`;

export const DetailsScreenContainer = styled.View`
  justify-content: center;
  align-items: center;
  width: 100%;
`;

export const LoaderContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  height: 250px;
`;

//i want a very light grey color and a shadow
export const DetailsDataTableContainer = styled.View`
  border-width: 0.8px;
  border-color: #d3d3d3;
  border-radius: 5px;
  margin-top: 10px;
  margin-bottom: 10px;
  width: 100%;
`;
