import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function CalculatorScreen({ navigation, history, setHistory }) {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [result, setResult] = useState(null);

  const calculate = (operator) => {
    let res;
    if (operator === "+") res = parseFloat(input1) + parseFloat(input2);
    else if (operator === "-") res = parseFloat(input1) - parseFloat(input2);
    else if (operator === "*") res = parseFloat(input1) * parseFloat(input2);
    else if (operator === "/") res = parseFloat(input1) / parseFloat(input2);

    setResult(res);
    setHistory([...history, { key: `${input1} ${operator} ${input2} = ${res}` }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculator</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter first number"
        value={input1}
        onChangeText={setInput1}
      />
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter second number"
        value={input2}
        onChangeText={setInput2}
      />

      <View style={styles.buttonRow}>
        <Button title="+" onPress={() => calculate("+")} />
        <Button title="-" onPress={() => calculate("-")} />
        <Button title="*" onPress={() => calculate("*")} />
        <Button title="/" onPress={() => calculate("/")} />
      </View>

      {result !== null && <Text style={styles.result}>Result: {result}</Text>}

      <Button
        title="View History"
        onPress={() => navigation.navigate("History")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  result: { fontSize: 20, marginVertical: 15, fontWeight: "bold" },
});
