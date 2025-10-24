/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import {
  View,
  SafeAreaView,
  Text,
  Dimensions,
  Image,
  StatusBar,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import styles from './auth';
import {TouchableRipple} from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {API_BASE_URL} from '../base_url';
import Toast from 'react-native-toast-message';

const {width} = Dimensions.get('window');
const resWidth = 360;
const {width: screenWidth} = Dimensions.get('window');

const OTP: React.FC = () => {
  const navigation = useNavigation<any>();
  const route = useRoute();
  const {phone, otp} = route.params as {phone: string; otp: number};
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [canResend, setCanResend] = useState(false);
  const [timer, setTimer] = useState(45);
  const ot1 = useRef<TextInput>(null);
  const ot2 = useRef<TextInput>(null);
  const ot3 = useRef<TextInput>(null);
  const ot4 = useRef<TextInput>(null);
  const ot5 = useRef<TextInput>(null);
  const ot6 = useRef<TextInput>(null);

  const [f1, setF1] = useState<string>('');
  const [f2, setF2] = useState<string>('');
  const [f3, setF3] = useState<string>('');
  const [f4, setF4] = useState<string>('');
  const [f5, setF5] = useState<string>('');
  const [f6, setF6] = useState<string>('');
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const isOtpComplete = f1 && f2 && f3 && f4;

  const focusNextInput = (index: number) => {
    const nextInput = [ot1, ot2, ot3, ot4, ot5, ot6][index + 1];
    if (nextInput.current) {
      nextInput.current.focus();
    }
  };
  const focusPreviousInput = (index: number) => {
    const prevInput = [ot1, ot2, ot3, ot4, ot5, ot6][index - 1];
    if (prevInput.current) {
      prevInput.current.focus();
    }
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    Toast.show({
      type,
      text1: message,
      position: 'bottom',
    });
  };
  const handleVerifyOTP = async () => {
    const enteredOtp = `${f1}${f2}${f3}${f4}${f5}${f6}`; // Combine the OTP from inputs
    const otpNumber = parseInt(enteredOtp, 10);
    if (enteredOtp.length !== 6) {
      showToast('Please enter a valid 6-digit OTP', 'error');
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/customer/login/verify-otp`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({phone, otp: otpNumber as number}),
        },
      );

      const data = await response.json();
      if (response.ok) {
        showToast('OTP verified successfully!', 'success');
        // Navigate to the next screen (e.g., Home or Dashboard)
        navigation.navigate('Home');
      } else {
        showToast(data.message || 'OTP verification failed!', 'error');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      showToast('An error occurred. Please try again.', 'error');
    }
  };

  const handleResend = async () => {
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
        body: JSON.stringify({phone}),
      });

      const data = await response.json();
      if (response.ok) {
        const message = data.message || 'Login successful! Redirecting...';
        showToast(` OTP: ${data.otp}`, 'success');
        resetTimer();
      } else {
        showToast(data.message || 'Login failed. Please try again.', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showToast('An error occurred. Please try again.', 'error');
    }
  };

  const resetTimer = () => {
    setTimer(45);
    setIsTimerActive(true);
    setCanResend(false);
  };

  useEffect(() => {
    // eslint-disable-next-line curly
    if (!isTimerActive) return;

    const countdown = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(countdown);
          setIsTimerActive(false);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [isTimerActive]);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="dark-content"
      />
      <View className="flex-1 bg-Secondary">
        <View className="w-full px-2 items-center pt-12 pb-7">
          <Image
            source={require('../../assets/image/auth-logo.png')}
            className=" relative"
          />
        </View>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{flexGrow: 1}}>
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
                style={styles.otpForm}
                className="bg-white h-[100vh] rounded-tr-[50px] rounded-tl-[50px] px-5  justify-start pt-8">
                <View className="pt-8 text-center justify-center items-center ">
                  <Text
                    className="text-[30px]  text-Darktext p-0 m-0 leading-[45px]"
                    style={{fontFamily: 'Poppins-Bold'}}>
                    Verify{' '}
                  </Text>
                  <Text
                    className="text-[30px]  text-Darktext p-0 m-0 leading-[45px]"
                    style={{fontFamily: 'Poppins-Bold'}}>
                    Your Account
                  </Text>
                  <Text
                    className="text-[16px]  text-Darktext p-0 m-0 leading-[20px] flex flex-wrap"
                    style={{fontFamily: 'Poppins-Light'}}>
                    6 digit code has been sent to
                  </Text>
                  <Text
                    className="text-[16px] p-0 m-0 leading-[20px]  text-darkOrange"
                    style={{fontFamily: 'Poppins-Medium'}}>
                    +91 {phone}
                  </Text>
                </View>
                <View className="flex flex-row justify-center items-center gap-2 mt-4">
                  {[f1, f2, f3, f4, f5, f6].map((value, index) => (
                    <TextInput
                      style={[
                        styles.inputotp,
                        {borderColor: f1.length >= 1 ? '#ED6A11' : '#F0F0F0'},
                      ]}
                      autoCorrect={false}
                      autoCapitalize="none"
                      keyboardType="number-pad"
                      maxLength={1}
                      ref={[ot1, ot2, ot3, ot4, ot5, ot6][index]}
                      value={value}
                      onChangeText={txt => {
                        if (index < 5 && txt.length >= 1) {
                          // Move to the next input
                          [setF1, setF2, setF3, setF4, setF5, setF6][index](
                            txt,
                          );
                          focusNextInput(index);
                        } else {
                          // Move back to the previous input
                          [setF1, setF2, setF3, setF4, setF5, setF6][index](
                            txt,
                          );
                          if (txt.length < 1 && index > 0) {
                            focusPreviousInput(index);
                          }
                        }
                      }}
                    />
                  ))}
                </View>
                <View className="mb2  pb-0 rounded-full overflow-hidden ">
                  <TouchableRipple
                    // onPress={() => navigation.navigate('Home')}
                    onPress={handleVerifyOTP}
                    rippleColor="rgba(0,0, 0, 0.75)"
                    disabled={
                      f1 !== '' &&
                      f2 !== '' &&
                      f3 !== '' &&
                      f4 !== '' &&
                      f5 !== '' &&
                      f6 !== ''
                        ? false
                        : true
                    }
                    className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center "
                    style={[
                      {
                        backgroundColor:
                          f1 !== '' &&
                          f2 !== '' &&
                          f3 !== '' &&
                          f4 !== '' &&
                          f5 !== '' &&
                          f6 !== ''
                            ? '#ED6A11'
                            : '#AFAFAF',
                      },
                    ]}>
                    <View className="flex items-center justify-center w-full flex-row gap-2">
                      <Text
                        className="text-white m-0 p-0 text-[17px]  uppercase flex items-center"
                        style={{fontFamily: 'Poppins-SemiBold'}}>
                        Verify OTP
                      </Text>
                      <View className="relative -top-[1px]">
                        <Ionicons name="arrow-forward" size={24} color="#fff" />
                      </View>
                    </View>
                  </TouchableRipple>
                </View>

                <View className="items-center justify-center relative my-4">
                  <Text
                    className="text-[14px]  text-Darktext p-0 m-0 leading-[23px] "
                    style={{fontFamily: 'Poppins-Regular'}}>
                    Didn't receive OTP?
                    <Text
                      className="text-[14px]  text-Darktext p-0 m-0 leading-[23px]  underline cursor-pointer "
                      style={{fontFamily: 'Poppins-SemiBold'}}
                      onPress={canResend ? handleResend : undefined}
                      disabled={!canResend}>
                      Resend OTP
                    </Text>
                  </Text>
                  <Text
                    className="text-[14px]  text-Darktext p-0 m-0 leading-[23px] "
                    style={{fontFamily: 'Poppins-Regular'}}>
                    Resend code in:{' '}
                    {timer > 0
                      ? `0:${timer < 10 ? `0${timer}` : timer}`
                      : '00:00'}
                  </Text>
                </View>
                <View className="items-center justify-center bg-white mt-[60px]">
                  <Text
                    className="text-base  text-Darktext p-0 m-0 leading-[45px]"
                    style={{fontFamily: 'Poppins-Regular'}}>
                    V 1.0.0
                  </Text>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </View>
    </SafeAreaView>
  );
};
export default OTP;
