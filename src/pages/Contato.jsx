import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Contato() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [errors, setErrors] = useState({});

  const validateField = (field, value) => {
    let newErrors = { ...errors };
    if (!value) newErrors[field] = "Campo obrigatório";
    else delete newErrors[field];
    setErrors(newErrors);
  };

  const canSubmit = () => {
    return nome && email && mensagem && Object.keys(errors).length === 0;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contato</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        onBlur={() => validateField("nome", nome)}
        style={styles.input}
      />
      {errors.nome && <Text style={styles.error}>{errors.nome}</Text>}

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        onBlur={() => validateField("email", email)}
        style={styles.input}
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      <TextInput
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        onBlur={() => validateField("mensagem", mensagem)}
        style={[styles.input, { height: 80 }]}
        multiline
      />
      {errors.mensagem && <Text style={styles.error}>{errors.mensagem}</Text>}

      <Button title="Enviar" onPress={() => alert("Mensagem enviada!")} disabled={!canSubmit()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, marginVertical: 5, width: 300 },
  error: { color: "red", fontSize: 12 }
});
