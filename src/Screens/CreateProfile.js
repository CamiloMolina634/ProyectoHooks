
import React, { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView, Alert, Image, } from 'react-native';
import { Avatar, TextInput, Card } from 'react-native-paper';
import styles from '../Styles/styles';
import { enableScreens } from 'react-native-screens';

enableScreens();

const CreateProfile = ({ navigation }) => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const isValid =
      name.trim() !== '' &&
      surname.trim() !== '' &&
      email.trim() !== '' &&
      phone.trim() !== '' &&
      description.trim() !== '';
    setIsFormValid(isValid);
  }, [name, surname, email, phone, description]);

  const handleSubmit = () => {
    if (!isFormValid) {
      Alert.alert('Error', 'Por favor, complete todos los campos.', [{ text: 'OK' }]);
      return;
    }

    const profileUser = { name, surname, email, phone, description };
    navigation.navigate('ViewProfile', { perfil: profileUser });
  };

  return (
    <View>
      <ScrollView>
        <View>
          <Image
            source={{ uri: 'https://example.com/profile.jpg' }}
            style={{ width: 100, height: 100 }}
          />
          <Text style={styles.text}>Crear un Perfil</Text>
        </View>

        <Card>
          <Card.Content>
            <Text>Nombre</Text>
            <TextInput
              label="Nombre"
              value={name}
              onChangeText={setName}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
              mode="outlined"
            />

            <TextInput
              label="Apellido"
              value={surname}
              onChangeText={setSurname}
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
              mode="outlined"
            />

            <TextInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              left={<TextInput.Icon icon="email" />}
              mode="outlined"
            />

            <TextInput
              label="Teléfono"
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
              left={<TextInput.Icon icon="phone" />}
              mode="outlined"
            />

            <TextInput
              label="Descripción"
              value={description}
              onChangeText={setDescription}
              style={styles.input}
              left={<TextInput.Icon icon="text" />}
              mode="outlined"
            />
            <Button
              title="Guardar"
              onPress={handleSubmit}
              disabled={!isFormValid}
            />
        </Card.Content>
      </Card>
    </ScrollView>
  </View>
);
};

export default CreateProfile;
