import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <View style={styles.nav}>
      <Link to="/" style={styles.link}><Text>Home</Text></Link>
      <Link to="/tratamentos" style={styles.link}><Text>Tratamentos</Text></Link>
      <Link to="/contato" style={styles.link}><Text>Contato</Text></Link>
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  link: {
    textDecorationLine: "none",
    color: "blue",
  },
});
