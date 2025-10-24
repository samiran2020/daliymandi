/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect, useRef } from 'react';
import {
  Text,
  View,
  SafeAreaView,
  StatusBar,
  Image,
  TextInput,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  ScrollView,
  RefreshControl,
  Animated,
  ActivityIndicator,
} from 'react-native';
import { TouchableRipple } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Toast from 'react-native-toast-message';
import styles from './auth';
import { API_BASE_URL } from '../base_url';

const Login: React.FC = () => {
  const navigation = useNavigation<any>();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        setLoading(false);
      }, 400);
    });
  }, [fadeAnim]);

  const showToast = (message: string, type: 'success' | 'error') => {
    Toast.show({
      type,
      text1: message,
      position: 'bottom',
    });
  };

  const handleLogin = async () => {
    if (phone.length !== 10) {
      showToast('Please enter a valid 10-digit phone number', 'error');
      return;
    }
    // Proceed with the API call if the phone number is valid
    try {
      const response = await fetch(`${API_BASE_URL}/customer/login/get-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone }),
      });

      const data = await response.json();
      if (response.ok) {
        const message = data.message || 'Login successful! Redirecting...';
        showToast(`${message} OTP: ${data.otp}`, 'success');
        console.log(data);
        // Navigate to OTP screen with the phone number
        navigation.navigate('OTP', { phone, otp: data.otp });
      } else {
        showToast(data.message || 'Login failed. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showToast('An error occurred. Please try again.', 'error');
    }
};
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="dark-content"
      />
      {loading ? (
        <Animated.View
          style={[styles.loaderContainer, {opacity: fadeAnim, flex: 1}]}>
          <ActivityIndicator size="large" color="#FD3815" />
        </Animated.View>
      ) : (
        <View className="flex-1 bg-Secondary">
          <View
            className="w-full px-2 items-center pt-12 pb-7"
            style={styles.imageLogin}>
            <Image
              source={require('../../assets/image/auth-logo.png')}
              className=" relative"
            />
          </View>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{flexGrow: 4}}>
              <ScrollView
                contentContainerStyle={{flexGrow: 1}}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    style={{backgroundColor: '#fff'}}
                  />
                }>
                <View
                  style={styles.loginForm}
                  className="bg-white rounded-tr-[50px] rounded-tl-[50px] px-5  justify-center">
                  <View className="pt-8 text-center justify-center items-center ">
                    <Text
                      className="text-[40px]  text-Darktext p-0 m-0 leading-[60px]"
                      style={{fontFamily: 'Poppins-Bold'}}>
                      Welcome
                    </Text>
                    <Text
                      className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]"
                      style={{fontFamily: 'Poppins-Light'}}>
                      Enter credentials to Login
                    </Text>
                  </View>
                  <View className="flex gap-4  mt-3">
                    <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center gap-2">
                      <View className="relative -top-[2px]">
                        <Feather name="smartphone" size={24} color="#333333" />
                      </View>
                      <TextInput
                        value={phone}
                        onChangeText={setPhone}
                        placeholder="phone"
                        autoCorrect={false}
                        autoCapitalize="none"
                        placeholderTextColor="#C1BFBF"
                        className="h-full w-full relative  text-base"
                        style={{fontFamily: 'Poppins-Regular'}}
                        keyboardType="phone-pad"
                      />
                    </View>
                    <View className="mt-4 mb-0 pb-0 rounded-full overflow-hidden ">
                      <TouchableRipple
                        // onPress={() => navigation.navigate('OTP')}
                        onPress={handleLogin}
                        rippleColor="rgba(0,0, 0, 0.75)"
                        className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center ">
                        <View className="flex items-center justify-center w-full flex-row gap-2">
                          <Text
                            className="text-white m-0 p-0 text-[17px]  uppercase flex items-center"
                            style={{fontFamily: 'Poppins-SemiBold'}}>
                            Sign in{' '}
                          </Text>
                          <View className="relative -top-[1px]">
                            <Ionicons
                              name="arrow-forward"
                              size={24}
                              color="#fff"
                            />
                          </View>
                        </View>
                      </TouchableRipple>
                    </View>
                  </View>
                </View>
                <View className="items-center justify-center bg-white pb-4">
                  <Text
                    className="text-base  text-Darktext p-0 m-0 leading-[20px]"
                    style={{fontFamily: 'Poppins-Regular'}}>
                    V 1.0.0
                  </Text>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Login;
