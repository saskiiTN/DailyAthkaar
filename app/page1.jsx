import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Dua from '../components/Dua';
import { Link } from 'expo-router';
import arrowback from '../assets/arrow.png';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useState, useEffect } from 'react';


SplashScreen.preventAutoHideAsync();

const page1 = () => {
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
            <ScrollView style={styles.scroll}>
                <Link style={styles.goBack} href='/' asChild>
                    <TouchableOpacity style={styles.goBack}>
                        <Image source={arrowback} style={styles.arrowBack}></Image>
                    </TouchableOpacity>
                </Link>
                <View style={styles.container}>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="
                    بِاسْمِكَ رَبِّـي وَضَعْـتُ جَنْـبي , وَبِكَ أَرْفَعُـه, فَإِن أَمْسَـكْتَ نَفْسـي فارْحَـمْها , وَإِنْ أَرْسَلْتَـها فاحْفَظْـها بِمـا تَحْفَـظُ بِه عِبـادَكَ الصّـالِحـين.
                    "></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="
                    اللّهُـمَّ إِنَّـكَ خَلَـقْتَ نَفْسـي وَأَنْـتَ تَوَفّـاهـا لَكَ ممَـاتـها وَمَحْـياها ، إِنْ أَحْيَيْـتَها فاحْفَظْـها ، وَإِنْ أَمَتَّـها فَاغْفِـرْ لَـها . اللّهُـمَّ إِنَّـي أَسْـأَلُـكَ العـافِـيَة.
                    "></Dua>
                    <Dua startValue={3} ktiba={styles.ktibaa} text="
                    اللّهُـمَّ قِنـي عَذابَـكَ يَـوْمَ تَبْـعَثُ عِبـادَك.
                    "></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="بِاسْـمِكَ اللّهُـمَّ أَمـوتُ وَأَحْـيا."></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="
                    الـحَمْدُ للهِ الَّذي أَطْـعَمَنا وَسَقـانا، وَكَفـانا، وَآوانا، فَكَـمْ مِمَّـنْ لا كـافِيَ لَـهُ وَلا مُـؤْوي.
                    "></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="
                    اللّهُـمَّ عالِـمَ الغَـيبِ وَالشّـهادةِ فاطِـرَ السّماواتِ وَالأرْضِ رَبَّ كُـلِّ شَـيءٍ وَمَليـكَه، أَشْهـدُ أَنْ لا إِلـهَ إِلاّ أَنْت، أَعـوذُ بِكَ مِن شَـرِّ نَفْسـي، وَمِن شَـرِّ الشَّيْـطانِ وَشِـرْكِه، وَأَنْ أَقْتَـرِفَ عَلـى نَفْسـي سوءاً أَوْ أَجُـرَّهُ إِلـى مُسْـلِم .
                    "></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text="
                    اللّهُـمَّ أَسْـلَمْتُ نَفْـسي إِلَـيْكَ، وَفَوَّضْـتُ أَمْـري إِلَـيْكَ، وَوَجَّـهْتُ وَجْـهي إِلَـيْكَ، وَأَلْـجَـاْتُ ظَهـري إِلَـيْكَ، رَغْبَـةً وَرَهْـبَةً إِلَـيْكَ، لا مَلْجَـأَ وَلا مَنْـجـا مِنْـكَ إِلاّ إِلَـيْكَ، آمَنْـتُ بِكِتـابِكَ الّـذي أَنْزَلْـتَ وَبِنَبِـيِّـكَ الّـذي أَرْسَلْـت. 

                    "></Dua>
                    <Dua startValue={33} ktiba={styles.ktibaa} text="سُبْحَانَ اللَّهِ.
                    "></Dua>
                    <Dua startValue={33} ktiba={styles.ktibaa} text="الْحَمْدُ لِلَّهِ.
                    "></Dua>
                    <Dua startValue={34} ktiba={styles.ktibaa} text="اللَّهُ أَكْبَرُ. 
                    "></Dua>
                    <Dua startValue={3} ktiba={styles.ktibaa} text={"يجمع كفيه ثم ينفث فيهما والقراءة فيهما‏:‏ ‏{‏قل هو الله أحد‏}‏ و‏{‏قل أعوذ برب الفلق‏}‏ و‏{‏قل أعوذ برب الناس‏}‏ ومسح ما استطاع من الجسد يبدأ بهما على رأسه ووجه وما أقبل من جسده."}
                    ></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} queue=
                        "من قرأ آيتين من آخر سورة البقرة في ليلة كفتاه."
                        header={
                            "سورة البقرة: \n أَعُوذُ بِاللَّهِ مِنْ الشَّيْطَانِ الرَّجِيمِ"
                        } text={"آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ. لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ. \n [البقرة 285 - 286] "}></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} queue=
                        "أجير من الجن حتى يصبح."
                        header={"آية الكرسى : \n أَعُوذُ بِاللَّهِ مِنْ الشَّيْطَانِ الرَّجِيمِ"} text={"اللّهُ لاَ إِلَـهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ. [البقرة 255]"}></Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} header={'أذكار من قلق في فراشه ولم ينم'} text={'عن بريدة رضي الله عنه، قال‏:‏ شكا خالد بن الوليد رضي الله عنه إلى النبي صلى الله عليه وسلم فقال‏:‏ يا رسول الله‏!‏ ما أنام الليل من الأرق، فقال النبي صلى الله عليه وسلم‏:‏ ‏"‏إذا أويت إلى فراشك فقل‏:‏ اللهم رب السموات السبع وما أظلت، ورب الأرضين وما أقلت، ورب الشياطين وما أضلت، كن لي جارا من خلقك كلهم جميعا أن يفرط علي أحد منهم أو أن يبغي علي، عز جارك، وجل ثناؤك ولا إله غيرك، ولا إله إلا أنت‏"\n\nعن عمرو بن شعيب، عن أبيه، عن جده: أن رسول الله صلى الله عليه وسلم كان يعلمهم من الفزع كلمات‏:‏ ‏"‏أعوذ بكلمات الله التامة من غضبه وشر عباده، ومن همزات الشياطين وأن يحضرون‏"'} >

                    </Dua>
                    <Dua startValue={1} ktiba={styles.ktibaa} text={'عن أبي قتادة رضي الله عنه قال‏:‏ قال رسول الله صلى الله عليه وسلم‏:‏ ‏"‏الرؤيا الصالحة‏"‏ وفي رواية ‏"‏الرؤيا الحسنة من الله، والحلم من الشيطان، فمن رأى شيئا يكرهه فلينفث عن شماله ثلاثا وليتعوذ من الشيطان، فإنها لا تضره‏".'} header="أذكار الأحلام"></Dua>
                </View>

            </ScrollView >
        )
    }
}
export default page1

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scroll: {
        flex: 1,
        margin: 20,
    },
    goBack: {
        height: 40,
        width: 40,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    arrowBack: {
        height: 40,
        width: 40,
        paddingTop: 20,
        paddingLeft: 20,
    },
    ktibaa: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 25,
        textAlign: "center",
    },
    specialKtiba: {
        fontFamily: 'KFGQPC Uthman Taha Naskh Regular',
        fontSize: 25,
        textAlign: "center",
        color: "#E9A319",
    },
    Quran: {
        fontFamily: 'AmiriQuran-Regular',
        fontSize: 25,
        textAlign: "center",
    }
})