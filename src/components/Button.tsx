import { TouchableOpacity, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import colors from '../constants/colors';

const CustomButton = ({ title, onPress, customStyle }: { title: string, onPress: () => void, customStyle?: StyleProp<ViewStyle> }) => {
    return (
        <TouchableOpacity style={[styles.container, customStyle]} onPress={onPress} >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    )
}

export default CustomButton;

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.secondary,
        padding: 10,
        borderRadius: 12,
        width:'100%',
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: colors.white
    }
})
