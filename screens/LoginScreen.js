import React, { useState } from "react";
import { Text, View,  StyleSheet, TextInput, Button } from 'react-native';
import { useFonts } from 'expo-font';

const LoginScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    navigation.navigate("Home", { userName: name });
  };

  return (
    <View style={styles.container}>

        <Text style={styles.text}>Welcome Back!</Text>
        <View>
          <TextInput
                  style={styles.input}
                  placeholder="Username"
                />
            <TextInput
                style={styles.input}
                placeholder="Enter your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
        </View>
        <View style={styles.buttonContainer}>
          <Button title="Login" onPress={handleLogin} />
        </View>
      </View>
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0073ffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    margin: 60,
    marginTop: 200,
    marginBottom: 200,
    borderRadius: 5,
  },
  text: {
    color: '#fff',
    fontSize: 25,
    fontFamily: 'Inter-Bold'
  },
  buttonContainer: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#0073ffff',
    fontSize: 18,
    fontFamily: 'Inter-Bold'
  },
  input: {
    height: 40,
    borderColor: '#fff',
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 20,
    width: '100%',
    minWidth: 200,
  },
});
