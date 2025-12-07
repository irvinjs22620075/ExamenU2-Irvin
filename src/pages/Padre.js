import { SafeAreaView, TouchableOpacity, StyleSheet, View } from 'react-native';
import AppBar from '../components/Appbar';

import Cards from '../components/Card';
import Boton from '../components/boton';
import NavBar from '../components/Navbar';

export default function Padre() {
    return (
        <SafeAreaView>

            <AppBar />
            
                {/* <Boton />
                <Cards /> */}
            
            {/* <NavBar/> */}
        </SafeAreaView>

    )
};


