import React from "react";

import { View, Image, ActivityIndicator, Text, StyleSheet } from "react-native";


export default props =>{    

    return(
        <View style={styles.container}>

            <View>

            <Image source={require("../assets/MusicLogo.png")} style={styles.tamImg}>
            </Image>

            <ActivityIndicator size={70} color={'#EA700C'} style={styles.carrega}>                
            </ActivityIndicator>

            <Text style={styles.txtTitulo}>
                MusicApp
            </Text>

            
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
    tamImg:{
        height: 220,
        width: 220,
    },
    carrega:{
        marginTop: 15,
    },    
    txtTitulo:{
        color: '#EA700C',
        fontSize: 45,
        fontWeight: '600',
        marginTop: 10,
    },
})