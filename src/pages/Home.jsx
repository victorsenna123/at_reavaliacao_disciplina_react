import React, { useContext } from "react";
import { View, Text, StyleSheet } from "react-native";
import { TratamentosContext } from "../context/TratamentosContext";

export default function Home() {
  const { tratamentos } = useContext(TratamentosContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo à Clínica Beleza Viva!</Text>
      <Text style={styles.description}>
        Aqui oferecemos os melhores tratamentos estéticos.
      </Text>
      <Text style={{ marginTop: 20 }}>
        Total de tratamentos cadastrados: {tratamentos.length}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold" },
  description: { fontSize: 16, marginTop: 10, textAlign: "center" }
});
