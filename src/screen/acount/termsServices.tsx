/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,TouchableOpacity } from 'react-native';
import styles from '../../../assets/style';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';



function TermsService(){
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className=" px-6 py-8 pb-3 flex-row items-start bg-Secondary">
            <TouchableOpacity onPress={() => navigation.navigate('Profile')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View>
                <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>Terms Of Services</Text>
                <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Rules for using our platform</Text>
            </View>
        </View>
        <ScrollView refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            <View className="px-6 pt-8 ">
                <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                Welcome to Agriallx Ventures PVT.LTD.
                By using our application, you agree to the following terms and conditions. Please read them carefully.
                </Text>
                <View className="py-4">
                    <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px] mb-1" style={{fontFamily:'Poppins-SemiBold'}}>
                        Acceptance of Terms
                    </Text>
                    <Text className="text-[14px]  text-[#A4A3A3] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                    By accessing or using our app, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use our services.
                    </Text>
                </View>
                <View className="py-4">
                    <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px] mb-1" style={{fontFamily:'Poppins-SemiBold'}}>
                    Use of the App
                    </Text>
                    <Text className="text-[14px]  text-[#A4A3A3] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                    You must be at least 13 years old to use our app. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
                    </Text>
                </View>
                <View className="py-4">
                    <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px] mb-1" style={{fontFamily:'Poppins-SemiBold'}}>
                    Content Ownership
                    </Text>
                    <Text className="text-[14px]  text-[#A4A3A3] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                    All content provided through the app, including text, graphics, logos, and software, is the property of [App Name] or its licensors and is protected by copyright and other intellectual property laws.
                    </Text>
                </View>
                <View className="py-4">
                    <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px] mb-1" style={{fontFamily:'Poppins-SemiBold'}}>
                    License to Use
                    </Text>
                    <Text className="text-[14px]  text-[#A4A3A3] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                    We grant you a limited, non-exclusive, non-transferable license to use the app for personal, non-commercial purposes. You may not modify, distribute, or create derivative works based on the app.
                    </Text>
                </View>
                <View className="py-4">
                    <Text className="text-[16px]  text-[#333333] p-0 m-0 leading-[23px] mb-1" style={{fontFamily:'Poppins-SemiBold'}}>
                    Disclaimers
                    </Text>
                    <Text className="text-[14px]  text-[#A4A3A3] p-0 m-0 leading-[23px]" style={{fontFamily:'Poppins-Regular'}}>
                    The app is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee that the app will be uninterrupted or error-free.
                    </Text>
                </View>
            </View>
        </ScrollView>
    </SafeAreaView>

  );
}



export default   TermsService;
