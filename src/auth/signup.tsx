/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { Text,View ,SafeAreaView,StatusBar,Image ,TextInput,KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform, ScrollView, RefreshControl,
} from 'react-native';
import styles from './auth';
import { TouchableRipple } from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

function SignUp(){
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  const [isPasswordSecure, setIsPasswordSecure] = useState(true);
  return (
    <SafeAreaView style={styles.container} >
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className="flex-1 bg-Secondary">
          <View className="w-full px-2 items-center pt-12 pb-7" style={styles. imageLogin}>
            <Image source={require('../../assets/image/auth-logo.png')} className=" relative" />
          </View>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ flex: 1 }}
            >
              <ScrollView contentContainerStyle={{ flexGrow: 1 }}  refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
              }>
                <View style={styles.loginForm} className="bg-white rounded-tr-[50px] rounded-tl-[50px] px-5  justify-center">
                    <View className="pt-8 text-center justify-center items-center w-full">
                      <Text className="text-[40px]  text-Darktext p-0 m-0 leading-[60px]" style={{fontFamily:'Poppins-Bold'}}>Sign Up</Text>
                      <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-Light'}}>Enter credentials to  Sign Up</Text>
                    </View>
                    <View className="flex gap-4 mt-3 justify-around ">
                        <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center gap-2">
                          <View  className="relative -top-[2px]">
                              <Ionicons name="person-outline" size={24} color="#333333"/>
                          </View>
                          <TextInput  placeholder="Name"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
                        </View>

                        <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center gap-2">
                          <View  className="relative -top-[2px]">
                            <MaterialCommunityIcons name="email-outline" size={24} color="#333333"/>
                          </View>
                          <TextInput  placeholder="Email"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
                        </View>

                        <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center gap-2">
                          <View  className="relative -top-[2px]">
                              <MaterialCommunityIcons name="lock-outline" size={24} color="#333333"/>
                          </View>
                          <TextInput  placeholder="Password" autoCorrect={false} autoCapitalize="none" placeholderTextColor="#C1BFBF" className="h-full w-full relative 
                           text-base" secureTextEntry={true} textContentType="password" style={{fontFamily:'Poppins-Regular'}}
                           />
                          <View  className=" absolute top-[10px] right-6 bottom-0 m-auto z-10 ">
                            <MaterialCommunityIcons name={isPasswordSecure ? 'eye-off-outline' : 'eye-outline'} size={20} color={isPasswordSecure ? '#D0D0D0' : '#333333'}
                            onPress={() => { isPasswordSecure ? setIsPasswordSecure(false) : setIsPasswordSecure(true); }}
                             />
                          </View>
                        </View>

                        <View className="mt-4 mb-0 pb-0 rounded-full overflow-hidden ">
                          <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center ">
                              <View className="flex items-center justify-center w-full flex-row gap-2">
                              <Text className="text-white m-0 p-0 text-[17px]  uppercase flex items-center" style={{fontFamily:'Poppins-SemiBold'}}>Sign Up </Text>
                              <View className="relative -top-[1px]"><Ionicons name="arrow-forward" size={24} color="#fff"/></View>
                              </View>
                          </TouchableRipple>
                        </View>
                    </View>
                    <View className="items-center justify-center relative my-4">
                      <Text  className="text-[14px]  text-Darktext p-0 m-0 leading-[23px] "  style={{fontFamily:'Poppins-Regular'}}>Already Have An Account? 
                      <Text className="text-[14px]  text-Darktext p-0 m-0 leading-[23px]  underline cursor-pointer "  style={{fontFamily:'Poppins-SemiBold'}} onPress={() => navigation.navigate('Login')}> Sign In</Text></Text>
                    </View>
                    {/* <View className="items-center justify-center relative my-4">
                        <Text className="relative z-10 w-10 h-10 rounded-full bg-[#FFECDC]
                        text-Darktext flex flex-col items-center justify-center text-center leading-[40px]  border-2 border-[#fff] ">OR</Text>
                        <View className="w-full h-[1px] bg-[#FFDDC1] relative -mt-[20px] " />
                    </View> */}
                    {/* <View className="items-center justify-center gap-2 mt-1">
                    <View className="flex flex-row gap-2">
                        <Image source={require('../../assets/image/google-icon.png')} className=" relative" />
                        <Text className="text-[14px]  text-Darktext p-0 m-0 leading-[23px] "  style={{fontFamily:'Poppins-Regular'}}>Continue with Google</Text>
                    </View>
                    <Text  className="text-[14px]  text-Darktext p-0 m-0 leading-[23px] "  style={{fontFamily:'Poppins-Regular'}}>Already Have An Account? 
                        <Text className="text-[14px]  text-Darktext p-0 m-0 leading-[23px]  underline cursor-pointer "  style={{fontFamily:'Poppins-SemiBold'}} onPress={() => navigation.navigate('Login')}> Sign In</Text></Text>
                    </View> */}
                </View>
                <View className="items-center justify-center bg-white ">
                  <Text className="text-base  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-Regular'}}>V 1.0.0</Text>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </View>
    </SafeAreaView>
  );
}



export default SignUp;
