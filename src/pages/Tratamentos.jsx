import React, { useState, useContext, useLayoutEffect, useEffect, useRef } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView, ActivityIndicator, Dimensions } from "react-native";
import { TratamentosContext } from "../context/TratamentosContext";

export default function Tratamentos() {
  const { tratamentos, dispatch } = useContext(TratamentosContext);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [duracao, setDuracao] = useState("");
  const [loading, setLoading] = useState(true);

  const scrollRef = useRef();
  const screenWidth = Dimensions.get("window").width;

  // Carregar dados iniciais do JSON
  useEffect(() => {
    const fetchTratamentos = async () => {
      try {
        const response = await fetch("/data/tratamentos.json");
        const data = await response.json();
        dispatch({ type: "SET", payload: data });
      } catch (err) {
        console.error("Erro ao carregar tratamentos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTratamentos();
  }, []);

  // Scroll automático ao adicionar tratamento
  useLayoutEffect(() => {
    if (!loading && scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated: true });
    }
  }, [tratamentos]);

  const addTratamento = () => {
    if (!nome || !descricao || preco <= 0 || !duracao) return;

    dispatch({
      type: "ADD",
      payload: { nome, descricao, preco, duracao }
    });

    setNome(""); setDescricao(""); setPreco(""); setDuracao("");
  };

  const removeTratamento = (index) => {
    dispatch({ type: "REMOVE", index });
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <ScrollView ref={scrollRef} contentContainerStyle={{ alignItems: "center", paddingBottom: 50 }}>
      <Text style={styles.title}>Cadastrar Tratamento</Text>

      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Descrição" value={descricao} onChangeText={setDescricao} style={styles.input} />
      <TextInput placeholder="Preço" value={preco} onChangeText={setPreco} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Duração" value={duracao} onChangeText={setDuracao} style={styles.input} />
      <Button title="Adicionar" onPress={addTratamento} />

      <Text style={{ marginTop: 20 }}>Total de tratamentos: {tratamentos.length}</Text>
      {tratamentos.length === 0 && <Text>Nenhum tratamento cadastrado</Text>}

      {tratamentos.map((item, index) => (
        <View key={index} style={[styles.card, { width: screenWidth > 600 ? 500 : screenWidth - 40 }]}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <Text>{item.descricao}</Text>
          <Text>Preço: R$ {item.preco}</Text>
          <Text>Duração: {item.duracao}</Text>
          <Button title="Remover" onPress={() => removeTratamento(index)} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 8, marginVertical: 5, width: 300 },
  card: { borderWidth: 1, padding: 10, marginVertical: 5, borderRadius: 8, alignItems: "center" },
  cardTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
});
