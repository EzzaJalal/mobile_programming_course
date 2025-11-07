import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Button, Alert, TextInput, Text } from 'react-native';

export default function App() {

  const [firstName, setFirstName] = useState('');

  const handlePress = () => {
    Alert.alert("Hello", "Hello " + firstName);
    setFirstName('');
  }

  return (
    <View style={styles.container}>
    <Text style={styles.textStyle}>Type your name here</Text>
      <TextInput
         placeholder= 'Type your name'
         onChangeText={text => setFirstName(text)}
         value={firstName} 
         //keyboardType= 'numeric'
      />
      <Button title= "Press Me" onPress={handlePress}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    color: 'green',
    fontSize:24,
  },

});

/*export default function NumberGame() {
  //States
  guess, randomNumber, counter, message 
  useEffect(() => {
    startGame();
  }, []);
  

  const startGame= () => {
    //reset counter
    //Gey random number 1-100
    //Initialize message -> Guess number 1-100
  }

  const makeGuess() => {
    // compare value that user typed to random number
    if(random > typed)
    // Increase counter
    startGame();
  }

}*/
