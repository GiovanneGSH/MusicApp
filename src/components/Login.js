import React from "react";

import { View, Text, TextInput, StyleSheet, Image } from "react-native";


export default props =>{
    return(
        <View style={styles.container}>

           <View style={styles.card}>

             <Image source={require("../assets/MusicLogo.png")} style={styles.tamImg}>
                </Image>

            <Text style={styles.txt}>Login</Text>
            <TextInput placeholder="Ex: NomeDeUsuario" style={styles.txtInput}></TextInput>

            <Text style={styles.txt}>Senha</Text>
            <TextInput placeholder="Ex:@123456" style={styles.txtInput}></TextInput>            

           </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#ECAE53',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card:{
        backgroundColor: '#FDBC5E',
        borderRadius: 15,
        width: 430,
        height: 430,
        justifyContent: 'center',              
    },
    tamImg:{
        height: 90,
        width: 90,
        marginBottom: 15, 
        alignSelf: 'center',         
        borderRadius: 15,      
        backgroundColor: '#ECAE53',    
    },
    txt:{
        color: '#FFF',
        fontSize: 30,
        fontWeight: '600',
        marginBottom: 15,
        alignSelf: 'flex-start',
        marginLeft: 15,             
    },
    txtInput:{
        backgroundColor: '#EA700C', 
        width: 400,
        borderRadius: 5,
        fontWeight: '600',
        fontSize: 15,
        marginBottom: 15,
        alignSelf: 'center',
    },
})