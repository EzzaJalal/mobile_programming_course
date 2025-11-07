import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import CalculatorScreen from "./screens/CalculatorScreen";
import HistoryScreen from "./screens/HistoryScreen";

const Stack = createStackNavigator();

export default function App() {
  const [history, setHistory] = useState([]); // shared history state

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Calculator">
          {(props) => (
            <CalculatorScreen
              {...props}
              history={history}
              setHistory={setHistory}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="History"
          options={{ title: "History" }} // shows title + back arrow automatically
        >
          {(props) => <HistoryScreen {...props} history={history} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

