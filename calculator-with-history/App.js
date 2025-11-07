import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Alert,
  FlatList,
} from 'react-native';

export default function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]); // history state

  const calculate = (operator) => {
    if (isNaN(parseFloat(input1)) || isNaN(parseFloat(input2))) {
      Alert.alert("Warning", "Enter a valid number");
    } else {
      let calcResult;
      if (operator === '+') {
        calcResult = parseFloat(input1) + parseFloat(input2);
      } else {
        calcResult = parseFloat(input1) - parseFloat(input2);
      }

      setResult(calcResult);

      // Add calculation to history
      const newEntry = `${input1} ${operator} ${input2} = ${calcResult}`;
      setHistory([...history, { key: newEntry }]);

      // Clear inputs after calculation
      setInput1('');
      setInput2('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.resultText}>
        Result: {result !== null ? result : '--'}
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

      {/* History Section */}
      <Text style={styles.historyTitle}>History</Text>
      <FlatList
        data={history}
        renderItem={({item}) => <Text style={styles.historyText}>{item.key}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingTop: 50,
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
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
  },
  historyText: {
    fontSize: 16,
    marginTop: 5,
  },
});
