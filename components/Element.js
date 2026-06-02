import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

const Element = (props) => {
    return (
        <Link href={props.link} asChild>
            <TouchableOpacity style={styles.Element}>
                <Text style={props.ktiba}>{props.text}</Text>
            </TouchableOpacity>
        </Link>
    )
}

const styles = StyleSheet.create({
    Element: {
        height: 200,
        width: 250,
        backgroundColor: '#eed5a0',
        marginTop: 20,
        marginBottom: 20,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default Element;
