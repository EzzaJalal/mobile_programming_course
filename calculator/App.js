import React, {useState} from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function App() {

  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [result, setResult] = useState(null);

  const calculate = (operator) => {
    if (isNaN(parseFloat(input1)) || isNaN(parseFloat(input2))) {
      Alert.alert("Warning", "Enter a valid number");
    } else {
      if (operator === '+')
        setResult(parseFloat(input1) + parseFloat(input2));
      else
        setResult(parseFloat(input1) - parseFloat(input2));

      // Clear inputs after calculation
      setInput1('');
      setInput2('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.resultText}>
        Result: {result !== null ? result.toFixed(2) : '--'}
      </Text>

      <TextInput
        keyboardType="numeric"
        placeholder="Enter a number"
        style={styles.textInput}
        onChangeText={text => setInput1(text)}
        value={input1}
      />

      <TextInput
        keyboardType="numeric"
        placeholder="Enter a number"
        style={styles.textInput}
        onChangeText={text => setInput2(text)}
        value={input2}
      />

      <View style={styles.buttonContainer}>
        <Button onPress={() => calculate('+')} title="+" />
        <Button onPress={() => calculate('-')} title="-" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',   // Vertically centered
    alignItems: 'center',       // Horizontally centered
    backgroundColor: '#fff',
  },
  resultText: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  textInput: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 5,
    fontSize: 18,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
    marginTop: 20,
  },
});