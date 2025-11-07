import React, {useState, useEffect} from "react";
import { StyleSheet, Text, TextInput, View, Button, Alert} from 'react-native';

export default function App() {

  const [text, setText] = useState("");
  const[guess, setGuess] = useState("");
  const[counter, setCounter] = useState(0);
  const[randomnum, setRandomnum] = useState(0);

  useEffect(() => resetGame(), []);

  const resetGame = () => {
    setRandomnum(Math.floor(Math.random() * 100) + 1);
    setText('Guess a number between 1-100');
    setCounter(0);
    setGuess('');
  }

  const makeGuess = () => {
    const number = parseInt(guess);

    if(isNaN(number) || number < 1 || number > 100) {
      setText("Enter a valid number between 1 and 100");
      return;
    }

    setCounter(prevCount => prevCount + 1);

    if (randomnum === number) {
      Alert.alert(`You guessed the number in ${counter + 1} guesses`);
      resetGame();
    }
    else if (randomnum < number) {
      setText(`Your guess ${guess} is too high`);
    }
    else {
      setText(`Your guess ${guess} is too low`);
    }

    setGuess('');
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Title / Message */}
        <Text style={styles.title}>{text}</Text>

        {/* Input for guess */}
        <TextInput
          style={styles.input}
          value={guess}
          onChangeText={setGuess}
          placeholder="Type your guess"
          keyboardType="numeric"
          returnKeyType="done"
          maxLength={3}
        />

        {/* Make Guess button */}
        <Button title="Make Guess" onPress={makeGuess} />

        {/* Counter */}
        <Text style={styles.counterText}>Guesses: {counter}</Text>

        {/* Restart button */}
        <Button title="Restart" onPress={resetGame} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  card: { width: "90%", alignItems: "center", padding: 20, borderRadius: 8, backgroundColor: "#f9f9f9", elevation: 3 },
  title: { fontSize: 18, marginBottom: 12, textAlign: "center", color: "#222" },
  input: {
    width: "60%",
    height: 44,
    borderColor: "#bbb",
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 18,
    marginBottom: 12,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#1e90ff",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 6,
    minWidth: 160,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  counterText: { marginTop: 6, color: "#444" },
  smallButton: { marginTop: 12, padding: 8 },
  smallButtonText: { color: "#1e90ff" },
});
