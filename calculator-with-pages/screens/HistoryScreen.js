import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function HistoryScreen({ history }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        renderItem={({ item }) => (
          <Text style={styles.historyText}>{item.key}</Text>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No history yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  historyText: { fontSize: 18, marginBottom: 8 },
  emptyText: { fontSize: 16, color: "gray", textAlign: "center", marginTop: 20 },
});
