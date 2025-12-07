import { View, Image } from 'react-native';
import { Avatar, Button, Card, Text, LeftContent } from 'react-native-paper';
export default function Cards() {
    return (
        <View style={{flex:1}}>
            <Card>
                {/* <Card.Title title="Card Titl" subtitle="" left={LeftContent} /> */}
                <Card.Content>
                    <Text style={{textAlign:'center'}} variant="titleLarge">Alumno</Text>
                </Card.Content> 
                <Image style={{width:200, height:170, borderRadius:20, alignSelf:'center'}} source={{ uri: 'https://static.vecteezy.com/system/resources/previews/006/487/917/original/man-avatar-icon-free-vector.jpg' }}/>
                <Card.Actions>
                    <Text style={{textAlign:'center', alignSelf:'center'}} variant="titleLarge">Irvin Jimenez Sanchez</Text>
                    
                </Card.Actions>
            </Card>
        </View>

    )
};