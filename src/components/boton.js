import {SafeAreaView, TouchableOpacity, StyleSheet, View} from 'react-native';
import AppBar from '../components/Appbar';

import Cards from '../components/Card';

export default function Boton(){
    return(
        <SafeAreaView>
            <View>
                <TouchableOpacity style={{backgroundColor:'#85a1e9ff', padding:10, borderRadius:10, width:100, heig:50,}}>
                    <Text>
                        Hola
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>

    )
};