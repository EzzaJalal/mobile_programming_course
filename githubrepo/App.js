import {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, FlatList, ActivityIndicator} from 'react-native';

export default function App() {
  const [keyword, setKeyword] = useState("");
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    setLoading(true);
    fetch(`https://api.github.com/search/repositories?q=${keyword}`)
      .then(response => {
        if (!response.ok)
          throw new Error("Something went wrong in fetch:" + response.status)

        return response.json();
      })
      .then(data => {
        setRepositories(data.items)
        setKeyword("");
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder= 'Enter keyword...'
        onChangeText={text => setKeyword(text)}
        value={keyword}
      />
      
      <Button title='Search' onPress={handleFetch} disabled={loading}/>

      {loading && <ActivityIndicator size="large"/>}

      <FlatList
        data={repositories}
        renderItem={({item}) =>
        <View style={{ margin: 15}}>
          <Text style={{ fontSize: 20, fontWeight: 'bold'}}>{item.full_name}</Text>
          <Text>{item.description}</Text>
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
    marginTop: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
