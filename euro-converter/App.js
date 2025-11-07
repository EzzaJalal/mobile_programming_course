import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Keyboard,
  Alert,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [rates, setRates] = useState({});
  const [codes, setCodes] = useState([]);
  const [selected, setSelected] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [converting, setConverting] = useState(false);
  const [result, setResult] = useState(null);

  // Your Fixer access key (do NOT commit this to public repos)
  const FIXER_KEY = "fe87d193074785ee21591aa3649dec5d";

  useEffect(() => {
    setLoading(true);
    Keyboard.dismiss();

    const url = `http://data.fixer.io/api/latest?access_key=${FIXER_KEY}`;

    fetch(url, { method: "GET" })
      .then((res) =>
        res
          .json()
          .then((data) => ({ ok: res.ok, status: res.status, data }))
      )
      .then(({ ok, status, data }) => {
        if (!ok) {
          const msg = data && data.error && data.error.info
            ? `HTTP ${status}: ${data.error.info}`
            : `Network response was not ok: ${status}`;
          throw new Error(msg);
        }

        if (data && data.success === false) {
          const info = data.error && data.error.info ? data.error.info : JSON.stringify(data.error);
          throw new Error("Fixer API error: " + info);
        }

        const r = data && data.rates ? data.rates : {};
        setRates(r);

        const keys = Object.keys(r).sort();
        setCodes(keys);
        setSelected(keys.includes("GBP") ? "GBP" : keys[0] || "");
      })
      .catch((err) => {
        console.error("Error fetching rates:", err);
        Alert.alert("Error loading rates", String(err.message || err));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleConvert = () => {
    const q = parseFloat(amount);
    if (!selected) {
      Alert.alert("Select currency", "Please select a currency code to convert from.");
      return;
    }
    if (Number.isNaN(q) || q <= 0) {
      Alert.alert("Invalid amount", "Please enter a positive number.");
      return;
    }
    setConverting(true);

    Promise.resolve()
      .then(() => {
        const rate = rates[selected];
        if (!rate) throw new Error("Selected currency rate not found.");
        // Fixer free plan uses EUR as base: rates[selected] = amount of selected currency per 1 EUR.
        // To convert X selected-currency -> EUR: euros = X / rates[selected]
        const euros = q / rate;
        setResult(euros);
      })
      .catch((err) => {
        console.error(err);
        Alert.alert("Conversion error", String(err.message || err));
      })
      .finally(() => setConverting(false));
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="auto" />
      <View style={styles.container}>
        {/* IMAGE (local asset) */}
        <Image
          source={require("./assets/money.png")}
          style={styles.image}
        />

        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {result == null ? "—" : `${result.toFixed(2)} €`}
          </Text>
        </View>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Amount"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            returnKeyType="done"
          />

          <View style={styles.pickerWrap}>
            {loading ? (
              <ActivityIndicator />
            ) : (
              // Picker acts as a dropdown
              <Picker
                selectedValue={selected}
                onValueChange={(val) => setSelected(val)}
                mode="dropdown"
                style={styles.picker}
              >
                {codes.map((c) => (
                  <Picker.Item key={c} label={c} value={c} />
                ))}
              </Picker>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, (loading || converting) && styles.buttonDisabled]}
          onPress={handleConvert}
          disabled={loading || converting}
        >
          <Text style={styles.buttonText}>
            {converting ? "Converting..." : "CONVERT"}
          </Text>
        </TouchableOpacity>

        {loading && <ActivityIndicator style={{ marginTop: 12 }} size="large" />}

        {/* FOOTER: hint text placed bottom-left so it doesn't overlap the picker */}
        <View style={styles.footer}>
          <Text style={styles.hintText}>
            Using Fixer endpoint. Free plan returns rates with EUR as base and may not allow changing base.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 36,
    alignItems: "center",
  },
  image: {
    width: 190,
    height: 150,
    resizeMode: "contain",
    marginBottom: 8,
  },
  resultBox: {
    marginTop: 3,
    marginBottom: 5,
    alignItems: "centre",
  },
  resultText: {
    fontSize: 26,
    fontWeight: "600",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginTop: 6,
  },
  input: {
    flex: 1,
    height: 44,
    borderBottomWidth: 2,
    borderColor: "#1aa7d6",
    marginRight: 8,
    paddingHorizontal: 8,
    fontSize: 16,
  },
  pickerWrap: {
    width: 140,
    justifyContent: "center",
    borderRadius: 4,
    backgroundColor: "#fafafa",
    borderWidth: 1,
    borderColor: "#e6e6e6",
  },
  picker: {
    width: 140,
    height: 215,
  },
  button: {
    marginTop: 18,
    backgroundColor: "#2196F3",
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 6,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  footer: {
    position: "absolute",
    left: 28,
    right: 28,
    bottom: 18,
  },
  hintText: {
    color: "#666",
    textAlign: "left",
  },
});



