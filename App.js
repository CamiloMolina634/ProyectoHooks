import React from "react";
import { NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider} from 'react-native-paper';
import CreateProfile from './src/Screens/CreateProfile';
import ViewProfile from './src/Screens/ViewProfile';
import ProfileList from "./src/Screens/ProfileList";
//Importacion de estilos
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ProfileList">
        <Stack.Screen name="ProfileList" component={ProfileList} options={{title: 'Lista de Perfiles'}}/>
        <Stack.Screen name="CreateProfile" component={CreateProfile} options={{title: 'Crear Perfil'}}/>
        <Stack.Screen name="ViewProfile" component={ViewProfile} options={{title: 'Ver Perfil'}}/>
      </Stack.Navigator>
    </NavigationContainer>
    </PaperProvider>
  )
}
  


