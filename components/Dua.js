import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Button } from "react-native";
import { Link } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

const Dua = (props) => {

    const [count, setCount] = useState(props.startValue);
    const onPress = () => setCount(prev => (prev > 0 ? prev - 1 : 0));

    return (
        <View style={styles.Dua}>
            <View style={styles.textContainer}>
                {!!props.header && (
                    <Text style={styles.specialKtiba}>{props.header}</Text>
                )}
                <Text style={styles.ktibaa}>{props.text}</Text>
                {!!props.queue && (
                    <Text style={styles.specialKtiba2}>{props.queue}</Text>
                )}
            </View>
            <TouchableOpacity onPress={onPress} style={styles.counter}>
                <Text style={styles.counterText}>{count}</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    Dua: {
        width: 320,
        backgroundColor: '#eed5a0',
        marginTop: 20,
        marginBottom: 20,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    textContainer: {
        flex: 1,
        width: 295,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        borderColor: "#E9A319",
        borderWidth: 2,
        padding: 5,
    },
    counter: {
        backgroundColor: "#E9A319",
        height: 60,
        width: 150,
        marginTop: 15,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    counterText: {
        fontSize: 20,
    },
    ktibaa: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 25,
        textAlign: "center",
        verticalAlign: "middle",
    },
    specialKtiba: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 25,
        textAlign: "center",
        color: "#E9A319",
    },
    specialKtiba2: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 20,
        textAlign: "center",
        color: "#A86523",
    }
});

export default Dua;
