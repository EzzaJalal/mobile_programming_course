import {useState, useEffect} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, TextInput, Button, View, FlatList, Text } from 'react-native';
import {db} from './firebaseConfig';
import {ref, push, onValue} from 'firebase/database';

export default function App() {
  const [product, setProduct] = useState({
    title:"",
    amount:"",
  })

  const [items, setItems] = useState([])

  const handleSave = () => {
    if(product.title) {
      push(ref(db, 'items/'), product);
    }
  }

  useEffect(() => {
    onValue(ref(db, '/items'), (snapshot) => {
      const data = snapshot.val();
      setItems(Object.values(data));
    });
  }, []);
  //console.log(product);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder= 'Enter title...'
        value={product.title}
        onChangeText= {text => setProduct({...product, title:text})}
      />

      <TextInput
        placeholder= 'Enter amount...'
        value={product.amount}
        onChangeText= {text => setProduct({...product, amount:text})}
      />

      <Button title='Save' onPress={handleSave}/>

      <FlatList
        data={items}
        renderItem={({item}) =>
          <View style ={{flexDirection:'row', gap: 30}}>
          <Text>{item.title}</Text>
          <Text>{item.amount}</Text>
          </View>
        }
      />
     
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
});
