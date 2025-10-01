import React, { useState } from 'react';
import { View, Text, Image, StatusBar, ImageBackground, TextInput, Button, TouchableOpacity } from 'react-native';
import IMAGES from '../../assets/imageassets';
import SafeAreaViewWrapper from '../../utills/SafeAreaViewWrapper';
import styles from './styles';
import colors from '../../constants/colors';
import CustomButton from '../../components/Button';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError]  = useState({email:'',password:''})


    const handleLogin = () => {
        // if(email === ''){
        //     setError({...error, email: 'Email is required'});
        // }
        // if(password === ''){
        //     setError({...error, password: 'Password is required'});
        // }
        console.log('Login', email, password);
    }

    return (
        <SafeAreaViewWrapper>
            <StatusBar backgroundColor={colors.primary} barStyle="dark-content" />

            <View style={styles.container} >
                <ImageBackground source={IMAGES.login_background} style={styles.backgroundImage} />
                <View style={styles.logoContainer} >
                    <Image source={IMAGES.logo} style={styles.logo} />
                </View>
                <View style={styles.loginContainer} >
                    <TextInput style={styles.loginInput} value={email} onChangeText={setEmail} placeholder='Email' />
                    <TextInput style={styles.loginInput} value={password} onChangeText={setPassword} placeholder='Password' />

                    <CustomButton onPress={handleLogin} title='Continue' />
                </View>
            </View>
        </SafeAreaViewWrapper>
    );
};

export default Login;