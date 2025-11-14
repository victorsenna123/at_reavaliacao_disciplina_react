import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./src/pages/Home";
import Tratamentos from "./src/pages/Tratamentos";
import Contato from "./src/pages/Contato";

import { TratamentosProvider } from "./src/context/TratamentosContext";

export default function App() {
  return (
    <TratamentosProvider>
      <Router>
        <View style={styles.container}>
          {/* Navbar */}
          <View style={styles.nav}>
            <Link to="/" style={styles.link}><Text>Home</Text></Link>
            <Link to="/tratamentos" style={styles.link}><Text>Tratamentos</Text></Link>
            <Link to="/contato" style={styles.link}><Text>Contato</Text></Link>
          </View>

          {/* Rotas */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tratamentos" element={<Tratamentos />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </View>
      </Router>
    </TratamentosProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  nav: { flexDirection: "row", justifyContent: "space-around", marginBottom: 20 },
  link: { textDecorationLine: "none", color: "blue" }
});
