/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,Image,TouchableOpacity, TextInput  } from 'react-native';
import styles from '../../../assets/style';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import { TouchableRipple } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Octicons from 'react-native-vector-icons/Octicons';

function EditProfile(){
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
      <ScrollView refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className=" px-5 py-8 pb-3 flex-row items-start bg-Secondary">
            <TouchableOpacity onPress={() => navigation.navigate('Profile')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View>
                <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>Profile</Text>
                <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Update your profile</Text>
            </View>
        </View>
        <View className="text-center items-center gap-3 my-5">
            <View className="relative">
                <View style={styles.profileImage}>
                    <Image source={require('../../../assets/image/big-avter.jpg')} className=" relative object-cover" />
                </View>
                <View className=" absolute bottom-0 -right-3 p-0 w-8 h-8 bg-Lightgrey flex items-center justify-center rounded-full">
                    <Feather name="edit-2" size={18} color="#333333"/>
                </View>
            </View>
        </View>
        <View className="flex mt-3  justify-around w-[90%] self-center ">
            <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center  mb-4">
                <View  className="relative -top-[2px]">
                    <Octicons name="person" size={24} color="#333333"/>
                </View>
                <TextInput  placeholder="Name"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
            </View>
            <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-5 items-center mb-4">
                <View  className="relative -top-[2px]">
                    <MaterialCommunityIcons name="email-outline" size={24} color="#333333"/>
                </View>
                <TextInput  placeholder="Email"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
            </View>
            <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-6 items-center mb-4">
                <View  className="relative -top-[2px]  mr-1">
                    <Octicons name="device-mobile" size={24} color="#333333"/>
                </View>
                <TextInput  placeholder="Phone"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
            </View>
            <View className="bg-Lightgrey rounded-full relative flex flex-row h-[55px] pl-6 items-center mb-4">
                <View  className="relative -top-[2px]  mr-1">
                    <Octicons name="location" size={24} color="#333333"/>
                </View>
                <TextInput  placeholder="Address"autoCorrect={false} autoCapitalize="none"  placeholderTextColor="#C1BFBF" className="h-full w-full relative  text-base" style={{fontFamily:'Poppins-Regular'}}/>
            </View>
            <View className="mt-4 mb-0 pb-0 rounded-full overflow-hidden ">
                <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center ">
                    <View className="flex items-center justify-center w-full flex-row gap-2">
                    <Text className="text-white m-0 p-0 text-[17px]  uppercase flex items-center" style={{fontFamily:'Poppins-SemiBold'}}>Update</Text>
                    <View className="relative -top-[1px]"><Ionicons name="arrow-forward" size={24} color="#fff"/></View>
                    </View>
                </TouchableRipple>
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>

  );
}



export default  EditProfile;
