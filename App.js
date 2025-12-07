import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import Padre from './src/pages/Padre';
import NavBar from './src/components/Navbar';
export default function App() {
  return (
    <PaperProvider >
      <Padre/>
      <NavBar/>
    </PaperProvider>
  );
}

