/* eslint-disable react-native/no-inline-styles */


import React, { Dispatch, SetStateAction } from 'react';
import {   View} from 'react-native';
// import styles from '../../auth/auth';
// import { Text,View ,SafeAreaView,StatusBar,Image ,TextInput,KeyboardAvoidingView, TouchableWithoutFeedback, Keyboard, Platform, ScrollView, RefreshControl} from 'react-native';
// import { TouchableRipple } from 'react-native-paper';
// import {useNavigation} from '@react-navigation/native';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import Feather from 'react-native-vector-icons/Feather';
import LottieView from 'lottie-react-native';

interface SplashProps{
  setIsLoading: Dispatch<SetStateAction<boolean>>;
}


function SplashScreen({setIsLoading}:SplashProps): JSX.Element {
  return (

      <View style={{flex:1,backgroundColor:'#FFECDC'}} >
        <LottieView
        source={require('../../../assets/splash.json')}
        autoPlay loop={false}
        resizeMode="cover"
        onAnimationFinish={()=> setIsLoading(false)}
        style={{flex:1}}
        />
      </View>

  );
}



export default SplashScreen;
