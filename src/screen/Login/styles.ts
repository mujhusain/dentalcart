import { StyleSheet } from "react-native";
import { screenHeight, screenWidth } from "../../utills/scale";
import colors from "../../constants/colors";

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    backgroundImage: {
        width: screenWidth,
        height: screenHeight-300,
        resizeMode: 'contain',
    },
    logoContainer: {
        backgroundColor: colors.white,
        position: 'relative',
        top: -200,
        justifyContent: 'center',
        alignItems: "center"
    },
    logo: {
        width: screenWidth - 200,
        resizeMode: 'contain'
    },
    loginContainer:{
        backgroundColor: colors.white,
        position: 'relative',
        top: -200,
        justifyContent: 'center',
        alignItems: "center",
        paddingHorizontal: 14,
        gap:20
    },
    loginText:{
        fontSize: 20,
        fontWeight: 'bold'
    },
    loginInput:{
        borderWidth: 1,
        borderColor: colors.black,
        width:'100%',
        height: 45,
        borderRadius: 10,
        paddingHorizontal: 10
    },
    errorText:{
        color:'red',
        fontSize:12
    }

});

export default styles;