import { StyleSheet, TextInput, View, Text, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const TextInputExample = () => {

  const [name, onChangeName] = useState('');
  const [email, onChangeEmail] = useState('');
  const [password, onChangePassword] = useState('');

  return (


    <SafeAreaProvider>
      <SafeAreaView>
        <View style={styles.content}>

          <Image source={require('./assets/computador.jpg')} style={styles.logo} />

          <Text style={styles.title}>Join Us!</Text>

        <Text style={styles.label}>Your name :</Text>
       <TextInput
          style={styles.input}
          onChangeText={onChangeName} 
          placeholder="Enter your full name"
          keyboardType="numeric"
          value={name}
        />
        
        <Text style={styles.label}>Your email :</Text>
        <TextInput
          style={styles.input}
          onChangeText={onChangeEmail}
          value={email}
          placeholder="Hello@gmail.com"
          keyboardType="email-adress"
        />
        <TextInput
          style={styles.input}
          onChangeText={onChangePassword}
          value={password}
          placeholder="Password"
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Create an account</Text>
        </TouchableOpacity>

        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    backgroundColor: '#fcfeff',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    height: 50,
    width: '100%', 
    backgroundColor: '#e1f5fe',
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 10,   
    padding: 10,
  },
  button: {
    backgroundColor: '#77d4ff',
    width: '100%',
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 150,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
});



export default TextInputExample;