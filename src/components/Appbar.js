import { View } from 'react-native';
import { Appbar } from 'react-native-paper';
export default function AppBar() {
    return (
        <View>
            <Appbar.Header>
                <Appbar.BackAction onPress={() => { }} />
                <Appbar.Content title="Examen U2" />
                <Appbar.Action icon="calendar" onPress={() => { }} />
                <Appbar.Action icon="magnify" onPress={() => { }} />
            </Appbar.Header>
        </View>

    )
};