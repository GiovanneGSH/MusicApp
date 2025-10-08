import React from "react";

import { StyleSheet } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import Splash from "./components/Splash";
import Login from "./components/Login";


export default () =>{
    return(
        <SafeAreaView style={styles.container}>

        {/* <Splash/> */}

        <Login/>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})