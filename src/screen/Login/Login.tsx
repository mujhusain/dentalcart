import React, { useEffect, useState } from 'react';
import { View, Text, Image, StatusBar, ImageBackground, TextInput, Button, TouchableOpacity, Alert } from 'react-native';
import IMAGES from '../../assets/imageassets';
import SafeAreaViewWrapper from '../../utills/SafeAreaViewWrapper';
import styles from './styles';
import colors from '../../constants/colors';
import CustomButton from '../../components/Button';
import { checkEmailValid } from '../../utills/utills';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../api/auth';
import { setLoginDetails } from '../../features/authSlice';

const Login = ({navigation, route}) => {
    const dispatch = useDispatch();
    const {user, token} = useSelector((state:any)=> state.auth);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');


    const handleLogin = async () => {
        if (email === '' || !checkEmailValid(email)) {
            setEmailError('Email is required and must be valid');
        } else {
            setEmailError('');
        }
        if (password === '') {
            setPasswordError('Password is required');
        } else {
            setPasswordError('');
        }

        if (emailError || passwordError) {
            return;
        }
        const res = await login({
            recipient: email,
            action: "login",
            verification_type: "password",
            authentication_type: "email",
            credential: password,
            new_password: ""
          })

        if(!res.token){
            Alert.alert("check email or password is correct")
            return;
        }
        dispatch(setLoginDetails({
            isAuthenticated: true,
            user: res.user,
            loading: false,
            error: null
        }))
        console.log('Login res',res);

    }

    useEffect(()=>{
        if(user !==null){
            navigation.navigate('Product')
        }
    },[user])

    return (
        <SafeAreaViewWrapper>
            <StatusBar backgroundColor={colors.primary} barStyle="dark-content" />

            <View style={styles.container} >
                <ImageBackground source={IMAGES.login_background} style={styles.backgroundImage} />
                <View style={styles.logoContainer} >
                    <Image source={IMAGES.logo} style={styles.logo} />
                </View>
                <View style={styles.loginContainer} >
                    <View style={{ width: '100%', gap: 10 }} >
                        <TextInput style={[styles.loginInput, { borderColor: emailError ? 'red' : colors.black }]} value={email} onChangeText={setEmail} placeholder='Email' />
                        {Boolean(emailError) && <Text style={styles.errorText}>{emailError}</Text>}
                    </View>
                    <TextInput style={styles.loginInput} value={password} onChangeText={setPassword} placeholder='Password' />

                    <CustomButton onPress={handleLogin} title='Continue' />
                </View>
            </View>
        </SafeAreaViewWrapper>
    );
};

export default Login;