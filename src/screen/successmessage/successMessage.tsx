
/* eslint-disable react-native/no-inline-styles */

import React, { useEffect, useRef } from 'react';
import {View ,SafeAreaView,StatusBar,Text,} from 'react-native';
import styles from '../../../assets/style';

import {useNavigation} from '@react-navigation/native';
import { TouchableRipple } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LottieView from 'lottie-react-native';


function Success(){
const navigation = useNavigation();
const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    animationRef.current?.play();
    animationRef.current?.play(30, 120);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
      <View className="flex1 justify-center items-center h-screen bg-Secondary">
                <View className="h-[250px]">
                  <LottieView
                      ref={animationRef}
                      source={require('../../../assets/success.json')}
                      style={{flexGrow:1, width:250}}
                      autoPlay loop={false}
                  />
                </View>
                <Text className="text-[50px]  text-Darktext p-0 m-0 leading-[56px] text-center" style={{fontFamily:'Poppins-Bold'}}>Order Confirmed<Text className="text-Primary">!</Text></Text>
                <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[18px] w-[70%] text-center mt-4" style={{fontFamily:'Poppins-Regular'}}>Your order has been placed successfully.</Text>
                <View className="mt-12 mb-0 pb-0 rounded-full overflow-hidden w-full px-5 ">
                    <TouchableRipple  onPress={() => navigation.navigate('Product')}  rippleColor="rgba(0,0, 0, 0.75)" className=" bg-darkOrange rounded-full">
                        <View className="flex items-center justify-center  flex-row gap-2 w-full h-16">
                            <Text className="text-white m-0 p-0 text-[17px]  uppercase flex items-center" style={{fontFamily:'Poppins-SemiBold'}}>Continue Shopping</Text>
                            <View className="relative -top-[1px]"><Ionicons name="arrow-forward" size={24} color="#fff"/></View>
                        </View>
                    </TouchableRipple>
                </View>
            </View>
    </SafeAreaView>

  );
}



export default Success;
