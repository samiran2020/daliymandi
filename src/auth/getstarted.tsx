/* eslint-disable react-native/no-inline-styles */

import React, { useEffect, useRef, useState } from 'react';
import { Text,View ,SafeAreaView,StatusBar,Image,Animated, ActivityIndicator } from 'react-native';
import styles from './auth';
import { TouchableRipple } from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

function GetStarted(){
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true); // Manage loading state
  const fadeAnim = useRef(new Animated.Value(0)).current; // Initial opacity is 0

  useEffect(() => {
    // Start fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1, // Fade in to fully visible (opacity 1)
      duration: 500, // Duration for the fade-in (1 second)
      useNativeDriver: true, // Use native driver for better performance
    }).start(() => {
      // Simulate loading process (e.g., fetching data)
      setTimeout(() => {
        setLoading(false); // After a delay, set loading to false
      }, 1000); // 2 seconds for simulation
    });
  }, [fadeAnim]);

  return (

    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="transparent" translucent={true} barStyle="dark-content" />
      {loading ? (
        <Animated.View style={[styles.loaderContainer, { opacity: fadeAnim, flex:1 }]}>
          <ActivityIndicator size="large" color="#FD3815" />
        </Animated.View>
      ) : (
      <View className="flex-1  gap-3 bg-Secondary relative">
            <View className="w-full px-3 items-center pt-14" style={styles.image}>
              <Image source={require('../../assets/image/dalimandi-main.png')} className=" relative top-12" />
            </View>
            <View className="px-8" style={styles.content}>
              <View className="">
                <Text className="text-[35px]  text-Darktext p-0 m-0 leading-[40px]" style={{ fontFamily: 'Poppins-Light' }}>Where </Text>
                <Text className="text-[35px]  text-Darktext p-0 m-0 leading-[45px]" style={{ fontFamily: 'Poppins-Light' }}>Shopping Meets</Text>
                <Text className="text-[35px]  text-Darktext p-0 m-0 leading-[45px]" style={{ fontFamily: 'Poppins-Bold' }}>Simplicity <Text className="text-darkOrange">!</Text></Text>
              </View>
              <View className=" mb-0 pb-0 rounded-full overflow-hidden ">
                <TouchableRipple onPress={() => navigation.navigate('Login')} rippleColor="rgba(208,159, 3, 0.75)" className=" rounded-full   bg-darkOrange w-full  h-16 items-center justify-center ">
                  <View className="flex items-center justify-center w-full flex-row gap-2">
                    <Text className="text-white m-0 p-0 text-[17px]  uppercase flex items-center" style={{ fontFamily: 'Poppins-SemiBold' }}>Get Started</Text>
                    <View className="relative -top-[1px]"><Ionicons name="arrow-forward" size={24} color="#fff" /></View>
                  </View>
                </TouchableRipple>
              </View>
            </View>
            <View className="items-center justify-center ">
              <Text className="text-base  text-Darktext p-0 m-0 leading-[20px]" style={{ fontFamily: 'Poppins-Regular' }}>V 1.0.0</Text>
            </View>
          </View>
      )}
    </SafeAreaView>
  );
}



export default GetStarted;


