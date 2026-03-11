import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Button, Alert } from "react-native";

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function login() {
    if (email.trim() === '' || senha.trim() === '') {
      Alert.alert('Erro', 'Preencha todos os campos!');
    } else if (email.includes(" ")) {
      Alert.alert('Erro', 'O email não pode conter espaços!');
    } else if (!email.includes("@")) {
      Alert.alert('Erro', 'O email deve conter @');
    } else {
      Alert.alert("Dados enviados com sucesso!");
    }
  }

  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <Text>Email:</Text>
      <TextInput
        placeholder="usuario@dominio"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Text>Senha:</Text>
      <TextInput
        placeholder="Senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true}
      />
      <Button
        title="Enviar"
        onPress={() => {
          login();
          setEmail("");
          setSenha("");
        }}
        color={"blue"}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
