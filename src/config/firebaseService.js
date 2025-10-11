import {db} from '../config/firebase';
import { collection, addDoc, getDocs, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const COLLECTION_NAME = 'profile';
//Crear Crud

export const createProfile = async (profileData) => { 
    try {
        const docRef = await addDoc(collection(db, COLLECTION_NAME), {
            ...profileData, 
            fechaCreacion: serverTimestamp()
        });
            console.log("Perfil creado con exito",docRef.id);
        
    }catch(error){
        console.error("Error creating profile:", error);
        throw error;
    }
}