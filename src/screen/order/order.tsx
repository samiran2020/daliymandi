
/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,TouchableOpacity,Image} from 'react-native';
import styles from '../../../assets/style';
import AntDesign from 'react-native-vector-icons/AntDesign';

import {useNavigation} from '@react-navigation/native';


import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Feather from 'react-native-vector-icons/Feather';
const Tab = createMaterialTopTabNavigator();

function PastOrder () {
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} refreshControl={
      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
      }
    >
      <View className="bg-white flex-1  px-4 pb-28">
          <View className="flex flex-row mt-4 justify-between items-center px-1">
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize', lineHeight:18}}>Jan, 2024</Text>
              <Text style={{fontFamily:'Poppins-Medium', color:'#A9A9A9', fontSize:16, textTransform:'capitalize', lineHeight:18}}>3 Order</Text>
          </View>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center justify-between">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
                <Text style={{fontFamily:'Poppins-Regular', color:'#01C33E', fontSize:13, textTransform:'uppercase',backgroundColor:'#E7FFEF', padding:8, alignSelf:'flex-end'}}>Deliverd</Text>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
                <Text style={{fontFamily:'Poppins-Regular', color:'#01C33E', fontSize:13, textTransform:'uppercase',backgroundColor:'#E7FFEF', padding:8, alignSelf:'flex-end'}}>Deliverd</Text>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
                <Text style={{fontFamily:'Poppins-Regular', color:'#01C33E', fontSize:13, textTransform:'uppercase',backgroundColor:'#E7FFEF', padding:8, alignSelf:'flex-end'}}>Deliverd</Text>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <View className="flex flex-row mt-4 justify-between items-center px-1">
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize', lineHeight:18}}>Feb, 2024</Text>
              <Text style={{fontFamily:'Poppins-Medium', color:'#A9A9A9', fontSize:16, textTransform:'capitalize', lineHeight:18}}>1 Order</Text>
          </View>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
                <Text style={{fontFamily:'Poppins-Regular', color:'#01C33E', fontSize:13, textTransform:'uppercase',backgroundColor:'#E7FFEF', padding:8, alignSelf:'flex-end'}}>Deliverd</Text>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function OngoingOrder() {
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}  refreshControl={
      <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
      }
    >
      <View className="bg-white flex-1  px-4 pb-28">
          <View className="flex flex-row mt-4 justify-between items-center px-1">
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize', lineHeight:18}}>Jan, 2024</Text>
              <Text style={{fontFamily:'Poppins-Medium', color:'#A9A9A9', fontSize:16, textTransform:'capitalize', lineHeight:18}}>5 Order</Text>
          </View>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center mb-2">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center mb-2">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center mb-2">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center mb-2">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity className="bg-[#F8F6F6] py-2 px-2 flex flex-row mt-4 rounded-[15px]" onPress={() => navigation.navigate('Login')}>
            <View className="w-[95px] h-[95px] border border-[#F0F0F0] flex items-center justify-center  overflow-hidden rounded-[15px]">
                <Image source={require('../../../assets/image/product.jpg')} className=" relative object-contain w-full h-full" />
            </View>
            <View className=" pl-2">
              <View className="flex flex-row gap-2 items-center mb-2">
                <View className="flex flex-row gap-1 items-center">
                  <AntDesign name="clockcircleo" size={16} color="#7A7A7A"/>
                  <Text style={{fontFamily:'Poppins-Regular', color:'#7A7A7A', fontSize:13, textTransform:'capitalize', lineHeight:18}}>12Jan,2024  |  10:25pm</Text>
                </View>
              </View>
              <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}>Patanjali Sooji</Text>
              <View className="flex flex-row gap-2 items-center">
                <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
                <Text style={{fontFamily:'Poppins-Regular', color:'#ED6A11', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
              </View>
            </View>
          </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function Tabs() {
  return (
    <Tab.Navigator initialRouteName="OngoingOrder" screenOptions={{
      tabBarAndroidRipple: { borderless: false },tabBarLabelStyle: {  fontSize:16, fontFamily:'Poppins-Medium', textTransform:'capitalize' },
      tabBarActiveTintColor:'#ED6A11',
      tabBarInactiveTintColor:'#333333',
      tabBarIndicatorStyle:{ backgroundColor:'#ED6A11', height:3},
      tabBarItemStyle:{borderBottomWidth:1, borderBottomColor:'#D0D0D0'},
      tabBarStyle:{shadowRadius:0, shadowColor:'#fff'},
    }}
    >
      <Tab.Screen name="Past Order" component={PastOrder}/>
      <Tab.Screen name="Ongoing Order" component={OngoingOrder}/>
    </Tab.Navigator>
  );
}

function Order(){
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className=" px-6 py-8 pb-3 flex-row items-start bg-Secondary">
            <TouchableOpacity onPress={() => navigation.navigate('Profile')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View className="pr-4">
                <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>All Orders</Text>
                <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>View your complete order history for easy tracking and reference.</Text>
            </View>
        </View>
        <Tabs/>
    </SafeAreaView>

  );
}



export default   Order;
