import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useState, useEffect } from 'react';
import React from 'react';
import Element from '../components/Element';
import { Link } from 'expo-router';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
SplashScreen.preventAutoHideAsync();

const Home = () => {
    const [fontLoaded, setFontLoaded] = useState(false)

    useEffect(() => {
        async function fetchFonts() {
            await Font.loadAsync({
                'KFGQPC Uthman Taha Naskh Regular': require('../assets/fonts/KFGQPC Uthman Taha Naskh Regular.ttf')
            })
            await Font.loadAsync({
                'AmiriQuran-Regular': require('../assets/fonts/AmiriQuran-Regular.ttf')
            })
            setFontLoaded(true)
            await SplashScreen.hideAsync()
        }

        fetchFonts()
    }, [])

    if (fontLoaded) {

        return (
            <View style={styles.container}>
                <Element ktiba={styles.test} link={'/page1'} text=
                    "أذكار النوم"
                ></Element>
                <Element ktiba={styles.test} link={'/page3'} text=
                    "أذكار الصباح"
                ></Element>
                <Element ktiba={styles.test} link={'/page2'} text=
                    "أذكار المساء"
                ></Element>
            </View>
        )
    }
}

export default Home

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f1f1f0',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    link: {
        height: 200,
        width: 250,
        backgroundColor: '#98E1FA',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    test: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 30,
    },
})