import { useRouter } from "expo-router";
import {View, Text, Button, StyleSheet, TextInput } from "react-native";

export default function Square(){

    const router = useRouter()

    return(
        <View style={styles.container}>
            <Text style={styles.mainTitle}> คำนวณพื้นที่สี่เหลี่ยม</Text>
            <Button title="กลับหน้าแรก" onPress={() => router.navigate('/')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor:"white",
        justifyContent: "center",
        alignItems: "center"
    },
    mainTitle:{
        fontSize:20,
        fontWeight: "700"
    },
    textInput:{
        borderWidth: 1,
        width: "80%",
        borderColor:"green"
    }
})