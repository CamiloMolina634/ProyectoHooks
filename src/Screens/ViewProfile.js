import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Button
} from 'react-native';
import { Card, Avatar, Divider, List, Chip, FAB, Text } from 'react-native-paper';
import styles from '../Styles/styles';
 
const ViewProfile = ({ route, navigation }) => {
  const { profile } = route.params;
 
  useEffect(() => {
    // Log para tracking
    console.log('Visualizando perfil de:', profile.name);
  }, [profile.name]);
 
  const handleVolver = () => {
    navigation.goBack();
  };
 
  const getInitials = () => {
    return `${profile.name}${profile.lastname}`.toUpperCase();
  };
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileHeader}>
        <Avatar.Text
          size={100}
          label={getInitials()}
          style={styles.avatar}
        />
        <Text style={styles.profileName}>
          {profile.name} {profile.lastName}
        </Text>
      </View>
 
      <Card style={styles.profileCard}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Información de Contacto</Text>
          <Divider style={styles.divider} />
          
          <List.Item
            title="Email"
            description={profile.email}
            left={props => <List.Icon {...props} icon="email" />}
            style={styles.listItem}
          />
          
          <List.Item
            title="Teléfono"
            description={profile.phone}
            left={props => <List.Icon {...props} icon="phone" />}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>
 
      {profile.description && (
        <Card style={styles.profileCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Acerca de mí</Text>
            <Divider style={styles.divider} />
            <Text style={styles.biografia}>
              {profile.description}
            </Text>
          </Card.Content>
        </Card>
      )}
 
      <View style={styles.buttonContainer}>
        <Button
          title="Editar Perfil"
          onPress={handleVolver}
          color="#6200EE"
        />
      </View>
 
      <FAB
        style={styles.fab}
        icon="arrow-left"
        onPress={handleVolver}
        label="Volver"
      />
    </ScrollView>
  );
};
 
export default ViewProfile;