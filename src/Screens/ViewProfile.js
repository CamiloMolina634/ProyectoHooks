

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Avatar, Card, FAB } from 'react-native-paper';
import styles from '../Styles/styles';

const ViewProfile = ({ route, navigation }) => {
  const { perfil } = route.params;

  const getInitials = () => {
    return `${perfil.name[0]}${perfil.surname[0]}`.toUpperCase();
  };

  const handleVolver = () => {
    navigation.goBack();
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <Avatar.Text 
          size={80} 
          label={getInitials()} 
          style={{ alignSelf: 'center', marginBottom: 20 }} 
        />
        <Text style={styles.title}>Perfil del Usuario</Text>

        <Card style={styles.card}>
          <Card.Content>
            <Text><Text style={styles.label}>Nombre:</Text> {perfil.name}</Text>
            <Text><Text style={styles.label}>Apellido:</Text> {perfil.surname}</Text>
            <Text><Text style={styles.label}>Email:</Text> {perfil.email}</Text>
            <Text><Text style={styles.label}>Teléfono:</Text> {perfil.phone}</Text>
            <Text><Text style={styles.label}>Descripción:</Text> {perfil.description}</Text>
          </Card.Content>
        </Card>
      </View>

      <FAB
        style={styles.fab}
        icon="arrow-left"
        onPress={handleVolver}
      />
    </ScrollView>
  );
};

export default ViewProfile;