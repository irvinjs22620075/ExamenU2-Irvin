import React from 'react';
import { useState } from 'react';
import { TouchableOpacity, View, ScrollView} from 'react-native';
import { BottomNavigation, Text, Provider } from 'react-native-paper';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import Cards from './Card';
import Boton from './boton';





function HomeScreen() {
    return (
        <View style={{ flex: 1, padding: 10, }}>
            <ScrollView>
            <View style={{ margin: 10 }}>

                <TouchableOpacity style={{ backgroundColor: '#7cbfebff', borderRadius: 15, width: 100, height: 50, alignSelf: 'flex-end' }}>
                    <Text style={{ alignSelf: 'center', fontWeight: 'bold', justifyContent: 'center', alignContent: 'center' }}>
                        Press me!!
                    </Text>
                </TouchableOpacity>
            </View>
            <Cards />
            <View style={{flexDirection:'row', padding:8}}>
                <View style={{marginRight:5,width:'50%', height:'auto', padding:10, backgroundColor:'#e8e8e8ff', elevation:4, borderRadius:8, marginTop:10,}}>
                    <Text style={{textAlign:'justify'}}>
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file.
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file. 
                </Text>
                </View>
                <View style={{width:'50%', height:'auto', padding:10, backgroundColor:'#e8e8e8ff', elevation:4, borderRadius:8, marginTop:10}}>
                    <Text style={{textAlign:'justify'}}>
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file.
                </Text>
                </View>
                
            </View>
            </ScrollView>
        </View>
    );
}

function SettingsScreen() {
    return (
        <View style={{ flex: 1, }}>
            <View style={{flexDirection:'row'}}>
                <View style={{marginRight:5,width:'50%', height:'auto', padding:10, backgroundColor:'#e8e8e8ff', elevation:4, borderRadius:8, marginTop:10,}}>
                    <Text style={{textAlign:'justify'}}>
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file.
                </Text>
                </View>
                <View style={{marginRight:5,width:'50%', height:'auto', padding:10, backgroundColor:'#e8e8e8ff', elevation:4, borderRadius:8, marginTop:10,}}>
                    <Text style={{textAlign:'justify'}}>
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file.
                </Text>
                </View>
                
            </View>
        </View>
    );
}


export default function NavBar() {
    const [index, setIndex] = useState(0);

    const routes = [
        { key: 'home', title: 'Home', icon: 'home' },
        { key: 'news', title: 'News', icon: 'newspaper' },

    ];

    const renderScene = ({ route }) => {

        switch (route.key) {

            case 'home':
                return <HomeScreen />;

            case 'news':
                return <SettingsScreen />;



            default:
                return null;
        }
    };

    return (
        <Provider>
            {renderScene({ route: routes[index] })}
            <BottomNavigation.Bar
                navigationState={{ index, routes }}
                onTabPress={({ route }) => {
                    const newIndex = routes.findIndex((r) => r.key === route.key);
                    if (newIndex !== -1) {
                        setIndex(newIndex);
                    }
                }}
                renderIcon={({ route, color }) => (
                    <Icon name={route.icon} size={24} color={color} />
                )}
                getLabelText={({ route }) => route.title}
            />
        </Provider>
    );
}
