
import React, { useState, useEffect } from 'react';
import {View, ScrollView, Alert, Image, KeyboardAvoidingView,Platform} from 'react-native';
import {Card, TextInput, Text, Button} from 'react-native-paper';
import styles from '../Styles/styles';
 
const CreateProfile = ({navigation}) =>{
    //nombre, apellido, email, telefono, descripcion
    //se crean los hooks
    const [name, setName] = useState('');
    const [lastName, setlastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [description, setDescription] =useState('');
    const [formValid, setFormValid] = useState(false);
 
    useEffect(()=>{
        const isValid = name.trim() !== '' &&
            lastName.trim() !== '' &&
            email.trim()  !== '' &&
            phone.trim()  !== '';
        setFormValid(isValid)
    },[name, lastName, email, phone]);
 
    const handleSave = () =>{
        if(!formValid){
            Alert.alert('Error','Los campos con * son obligatorios',[{text: 'OK'}])
            return;
        }
 
        const profileUser = { name, lastName, email, phone, description };
        navigation.navigate('ViewProfile', {profile: profileUser});
    }
    return(
        <View> 
            style={styles.container}
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.headerContainer}>
                    <Image
                        source={{uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=…'}}
                        style = {styles.profileImage}
                    />
                    <Text style={styles.title}>Crear un perfil</Text>
                </View>
                <Card>
                    <Card.Content>
                        <TextInput
                            label={'* Nombre'}
                            value={name}
                            onChangeText={setName}
                            style= {styles.input}
                            left = {<TextInput.Icon icon="account"/>}
                            mode='outlined'
                        />
 
                        <TextInput
                            label={'* Apellido'}
                            value={lastName}
                            onChangeText={setlastName}
                            style= {styles.input}
                            left = {<TextInput.Icon icon="account-outline"/>}
                            mode='outlined'
                        />
                        <TextInput
                            label={'* Email'}
                            value={email}
                            onChangeText={setEmail}
                            style= {styles.input}
                            left = {<TextInput.Icon icon="email"/>}
                            mode='outlined'
                        />
 
                        <TextInput
                            label={'* Telefono'}
                            value={phone}
                            onChangeText={setPhone}
                            style= {styles.input}
                            left = {<TextInput.Icon icon="phone"/>}
                            mode='outlined'
                        />
 
                        <TextInput
                            label={'Descripcion'}
                            value={description}
                            onChangeText={setDescription}
                            style= {styles.input}
                            left = {<TextInput.Icon icon='text'/>}
                            mode='outlined'
                        />
 
                        <View style={styles.infoContainer}>
                            <Text style={styles.infoText}>* Campos obligatorios</Text>
                        </View>
 
                        <Button
                            mode='contained'
                            onPress={handleSave}
                            style= {styles.button}
                            icon="content-save"
                            disabled={!formValid}
                        >
                            Guardar Perfil
                        </Button>
                    </Card.Content>
                </Card>
            </ScrollView>
        </View>
    );
 
}//la llave que cierra el metodo CreateProfile
 
export default CreateProfile;
 