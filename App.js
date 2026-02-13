import { StyleSheet, TextInput, View, Text, Image, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import   { Ionicons, FontAwesome } from '@expo/vector-icons';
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

        <View style= {styles.dividerContainer}>
          <View style={styles.line} />  
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.line} />
        </View>

        <View style = {styles.socialContainer}>
        <TouchableOpacity style={styles.socialCircle}>
          <FontAwesome name="facebook" size={24} color="#3b5998" /></TouchableOpacity>
        <TouchableOpacity style={styles.socialCircle}>
          <FontAwesome name="google" size={24} color="#db4437" /></TouchableOpacity>
        <TouchableOpacity style={styles.socialCircle}>
          <FontAwesome name="instagram" size={24} color="#1da1f2" /></TouchableOpacity>
        </View>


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
  label: {
    alignSelf: 'flex-start',
    fontSize: 16, 
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',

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
  socialContainer: {
    flexDirection: 'row', 
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  socialCircle: {
    width: 45,
    height: 45,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#0099cc',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10, 
    marginTop: 10
  },
  
  button: {
    backgroundColor: '#77d4ff',
    width: '100%',
    height: 50,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 1,
  },
});



export default TextInputExample;