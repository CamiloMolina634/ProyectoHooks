import React, { useState, useEffect } from 'react';
import { View, Text, Button, ScrollView, Alert, Image, RefreshControl,Platform,KeyboardAvoidingView } from 'react-native';
import { Avatar, TextInput, Card } from 'react-native-paper';
import styles from '../Styles/styles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import{ useFocusEffect } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
enableScreens();

const ProfileList = ({ navigation }) => {
    const [profiles, setProfiles] = useState([]);
    const [profileFilter, setProfileFilter] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [selectProfile, setSelectProfile] = useState();

    const useAsyncStorage = (key) => {
        const geData = async () => {
            try {
                 const jsonValue = await AsyncStorage.getItem(key);
                return jsonValue != null ? JSON.parse(jsonValue) : null;
    }catch(error){
        console.log('Errror cargando la informacion', error);
        return null;
    } 
};
   const storeData = async (value) => {
    try {
        const jsonValue = JSON.stringify(value);//Ubica posicion
        await AsyncStorage.setItem(key, jsonValue);
        return true;

    }catch(error){
        console.log('Ocurrio un error guardando los datos', error);
        return false;
    }
};
    const removeItem = async () => {
        try {
            await AsyncStorage.removeItem(key);
            return true;
        }catch(error){
            console.log('Ocurrio un error eliminando los datos', error);
            return false;
        }
};
    return {geData, storeData, removeItem};

};
 useEffect(() => {
    loadProfiles();
 },[]);




}//End component

export default ProfileList;