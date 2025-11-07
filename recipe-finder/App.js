import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
  Keyboard,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFetch = () => {
    const q = ingredient.trim();
    if (!q) {
      setMessage("Please enter an ingredient.");
      return;
    }
    setMessage("");
    setLoading(true);
    Keyboard.dismiss();

    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
      q
    )}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok: " + res.status);
        return res.json();
      })
      .then((data) => {
        // API returns { meals: [...] } or { meals: null } if no match
        if (!data.meals) {
          setMeals([]);
          setMessage("No recipes found for that ingredient.");
        } else {
          setMeals(data.meals);
          setMessage("");
        }
        setIngredient("");
      })
      .catch((err) => {
        console.error(err);
        setMessage("Error fetching recipes. Try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{item.strMeal}</Text>
      </View>
    </View>
  );

  const ItemSeparator = () => <View style={styles.separator} />;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <Text style={styles.label}>Enter ingredient</Text>
        <TextInput
          style={styles.input}
          placeholder="tomato, chicken, rice..."
          value={ingredient}
          onChangeText={setIngredient}
          onSubmitEditing={handleFetch}
          returnKeyType="search"
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleFetch}
          disabled={loading}
        >
          <Text style={styles.buttonText}>{loading ? "Searching..." : "FIND"}</Text>
        </TouchableOpacity>

        {message ? <Text style={styles.message}>{message}</Text> : null}

        {loading && <ActivityIndicator size="large" style={{ marginTop: 12 }} />}

        <FlatList
          data={meals}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderItem}
          ItemSeparatorComponent={ItemSeparator}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            !loading && !message ? (
              <Text style={styles.emptyText}>No recipes to show. Try a search.</Text>
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    marginLeft: 4,
    color: "#222",
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 12,
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    letterSpacing: 0.6,
  },
  message: {
    marginTop: 10,
    color: "#555",
    textAlign: "center",
  },
  listContent: {
    paddingTop: 18,
    paddingBottom: 60,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 6,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  textWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "500",
  },
  separator: {
    height: 1,
    backgroundColor: "#e6e6e6",
    marginLeft: 0,
  },
  emptyText: {
    marginTop: 30,
    textAlign: "center",
    color: "#666",
  },
});
