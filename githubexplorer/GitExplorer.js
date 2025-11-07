import {useState} from "react";
import {View, StyleSheet} from "react-native";
import {TextInput, Button, Card, Text} from "react-native-paper";
import {FlatList} from "react-native";


export default function GitExplorer() {
    const [keyword, setKeyword] = useState("");
    const [repositories, setRepositories] = useState([]);
    const [loading, setLoading] = useState(false);

const handleFetch = () => {
  setLoading(true);
  fetch(`https://api.github.com/search/repositories?q=${keyword}`)
  .then(response => {
    if (!response.ok)
      throw new Error("Error in fetch: " + response.statusText);

    return response.json();
  })
  .then(data => setRepositories(data.items))
  .catch(err => console.error(err))
  .finally(() => setLoading(false));
}

    console.log(repositories);

    return (
        <View style={styles.container}>
            <TextInput
                mode="outlined"
                style={{width: 300}}
                label= "Type keyword..."
                value={keyword}
                onChangeText={text=> setKeyword(text)}
            />
            <Button
                loading={loading}
                mode="contained" 
                icon="search-web" 
                style={{marginTop: 10}}
                onPress={handleFetch}
            >
                Search
            </Button>
            <FlatList
                style={{width: '90%'}}
                data={repositories}
                renderItem={({item}) =>
                <Card style={{margin: 5}}>
                    <Card.Title
                        title={item.full_name}
                    />
                    <Card.Content>
                        <Text variant="bodyMedium">{item.description}</Text>
                    </Card.Content>
                </Card>
                }
            />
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