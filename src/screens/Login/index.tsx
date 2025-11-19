import React from 'react';
import {
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Text,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { styles } from './styles';
import { RootStackParamList } from '../../navigation';
import { Button } from '../../components/Button';

const PLACEHOLDER_COLOR = '#888';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function Login({ navigation }: Props) {
  const [inputValue, setInputValue] = React.useState('');
  const [passwordValue, setPasswordValue] = React.useState('');

  const isButtonDisabled = inputValue.trim() === '' || passwordValue.trim() === '';

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
        <Image
          source={require('../../assets/logo-x.png')}
          style={styles.headerLogo}
        />
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Para começar, informe telefone, e-mail ou @nomedeusuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Celular, e-mail ou nome de usuário"
          placeholderTextColor={PLACEHOLDER_COLOR}
          keyboardType="email-address"
          value={inputValue}
          onChangeText={setInputValue}
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor={PLACEHOLDER_COLOR}
          secureTextEntry={true}
          value={passwordValue}
          onChangeText={setPasswordValue}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity>
          <Text style={styles.forgotPasswordText}>Esqueceu sua senha?</Text>
        </TouchableOpacity>
        
        <Button 
          title="Avançar" 
          onPress={() => navigation.replace('MainTabs')} 
          disabled={isButtonDisabled}
        />
      </View>
    </SafeAreaView>
  );
}