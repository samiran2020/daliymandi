/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,Image,TouchableOpacity  } from 'react-native';
import styles from '../../../assets/style';
import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';

import {useNavigation} from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

function Profile(){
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
      <View className=" px-6 py-8 pb-3 bg-Secondary ">
        <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>Profile</Text>
        <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Update your profile</Text>
      </View>
      <ScrollView refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
          <View className="text-center items-center gap-3 pt-8">
              <View className="relative">
                <View style={styles.profileImage}>
                  <Image source={require('../../../assets/image/big-avter.jpg')} className=" relative object-cover" />
                </View>
                <View className=" absolute bottom-0 -right-3 p-0 w-8 h-8 bg-Lightgrey flex items-center justify-center rounded-full">
                  <Feather name="edit-2" size={18} color="#333333"/>
                </View>
              </View>
              <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Medium'}}>Peter Smith</Text>
              <View className="flex-row items-center">
                <Octicons name="location" size={20} color="#FD3815" />
                <Text className="text-[16px]  text-[#7A7A7A] p-0 m-0 leading-[20px] ml-1" style={{fontFamily:'Poppins-Regular'}}>Kolkata, Park Street..</Text>
              </View>
          </View>
          <View className="rounded-2xl bg-Lightgrey mx-5 mt-8 mb-28">
              <TouchableOpacity className="flex-row px-4 py-4 items-center border-b border-[#DFDFDF]" onPress={() => navigation.navigate('EditProfile')} >
                  <View className="w-[50px] h-[50px] bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Octicons name="person" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>My Account</Text>
                    <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Make changes to your account</Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#A4A3A3" style={{marginLeft:'auto'}} />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row px-4 py-4 items-center border-b border-[#DFDFDF]" onPress={() => navigation.navigate('Order')} >
                  <View className="w-[50px] h-[50px]  bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Ionicons name="bag-check-outline" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>My Order</Text>
                    <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Check your order history</Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#A4A3A3" style={{marginLeft:'auto'}} />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row px-4 py-4 items-center border-b border-[#DFDFDF]" onPress={() => navigation.navigate('TermsService')} >
                  <View className="w-[50px] h-[50px]  bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Feather name="grid" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>App info</Text>
                    <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Unlock new features & app update.</Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#A4A3A3" style={{marginLeft:'auto'}} />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row px-4 py-4 items-center border-b border-[#DFDFDF]" onPress={() => navigation.navigate('TermsService')} >
                  <View className="w-[50px] h-[50px]  bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Feather name="settings" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>Help & Support</Text>
                    <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Need assistance? just a click away.</Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#A4A3A3" style={{marginLeft:'auto'}} />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row px-4 py-4 items-center border-b border-[#DFDFDF]" onPress={() => navigation.navigate('TermsService')} >
                  <View className="w-[50px] h-[50px]  bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Feather name="shield" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>Terms Of Services</Text>
                    <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Rules for using our platform.</Text>
                  </View>
                  <Feather name="chevron-right" size={20} color="#A4A3A3" style={{marginLeft:'auto'}} />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row px-4 py-4 items-center" onPress={() => navigation.navigate('Login')} >
                  <View className="w-[50px] h-[50px]  bg-lightOrange rounded-[18px] mr-2 items-center justify-center">
                    <Feather name="power" size={24} color="#fff"/>
                  </View>
                  <View className="relative">
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[20px]" style={{fontFamily:'Poppins-SemiBold'}}>Log Out</Text>
                  </View>
              </TouchableOpacity>
          </View>
      </ScrollView>
    </SafeAreaView>

  );
}



export default  Profile;
