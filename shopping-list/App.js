import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {
    if (item.trim() !== "") {
      setItems([...items, item]); // add new item
      setItem("");
    }
  };

  const handleClear = () => {
    setItems([]); // clear all items
  };

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        placeholder="Enter item"
        style={styles.input}
        onChangeText={text => setItem(text)}
        value={item}
      />

      <View style={styles.buttonContainer}>
        <Button title="ADD" onPress={handleAdd} />
        <Button title="CLEAR" onPress={handleClear} />
      </View>

      <Text style={styles.heading}>Shopping List</Text>

      <FlatList
        data={items}
        renderItem={({ item }) => (
          <Text style={styles.listItem}>{item}</Text>
        )}
        keyExtractor={(item, index) => index.toString()}
      />

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    width: 200,
    height: 40,
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10, // spacing between buttons (works in newer RN versions)
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'blue',
    marginBottom: 10,
  },
  listItem: {
    fontSize: 16,
    marginVertical: 2,
  },
});
