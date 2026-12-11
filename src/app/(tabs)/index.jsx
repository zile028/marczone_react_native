import {ScrollView, StyleSheet, Text} from "react-native";
import {globalStyles} from "../styles/global";
import HomeHeader from "../components/HomeHeader";
import {Link} from "expo-router";


export default function HomeScreen() {
    return (
        <ScrollView style={globalStyles.container}>
            <Text style={globalStyles.title}>MacroZone</Text>
            <HomeHeader/>
            <Link href={'/meals'} style={{fontSize: 18, color: "#007bff"}}>Go to Meals</Link>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1a1a2e",
        paddingTop: 60,
        paddingHorizontal: 20
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#ffffff"
    },
    date: {
        fontSize: 14,
        color: "#a0a0b0",
        marginTop: 4,
        marginBottom: 30
    }
});
