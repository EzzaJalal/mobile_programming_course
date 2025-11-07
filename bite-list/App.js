import { StatusBar } from 'expo-status-bar';
import {useState} from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  console.log(tasks);

  const handleSave = () => {
    setTasks([task, ...tasks]);
    setTask("");
  }
  return (
    <SafeAreaView style={styles.container}>
    <TextInput placeholder= 'Enter a new task'
    onChangeText={text => setTask(text)}
    value={task}
    />
    <Button
      title="ADD TASK"
      onPress={handleSave}
    />
    <FlatList
      style={{width: '90%', marginTop: 20}}
      data={tasks}
      renderItem={({item}) => 
        <View style={styles.listItem}>
          <Text>{item}</Text>
        </View>
      }
    />
    <StatusBar style="auto" />
    </SafeAreaView>
   
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //marginTop: 50,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItem: {
    backgroundColor: 'lightblue',
    margin:5,
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
