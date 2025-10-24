/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View,Text} from 'react-native';
import styles from '../assets/style';
import Order from '../src/screen/order/order';
import Product from '../src/screen/product/product';
import FeatureProduct from '../src/screen/feature-product/feature-product';
import Profile from '../src/screen/acount/profile';
import GetStarted from '../src/auth/getstarted';
import Login from '../src/auth/login';
import SignUp from '../src/auth/signup';
import ForgetPassword from '../src/auth/forgetpassword';
import EditProfile from '../src/screen/acount/editProfile';
import Cart from '../src/screen/cart/cart';
import Home from '../src/screen/home/home';
import OTP from '../src/auth/otp';
import Test from '../src/screen/test';

import Feather from 'react-native-vector-icons/Feather';
import Octicons from 'react-native-vector-icons/Octicons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  BottomSheetModalProvider,
} from '@gorhom/bottom-sheet';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

function BottomTab(){


  return (
    <GestureHandlerRootView style={{ flexGrow:1}} >
      <BottomSheetModalProvider >
        <Tab.Navigator
        initialRouteName="Home"
        tabBarOptions={{
          showLabel: false,
          backgroundColor:'#fff',
        }}
        screenOptions={{
          headerShown: false, // Hide the header for all screens in the bottom tab navigator
          tabBarStyle: { height:70,backgroundColor:'#fff',shadowRadius:24,padding:0,paddingTop:7,
             justifyContent:'space-between', position:'relative',display:'flex', alignItems:'center',
          },
        }}
        >
            <Tab.Screen name="Home"  component={Home} options={{tabBarIcon: ({focused }) => (
                <View style={{ display:'flex', alignItems:'center', justifyContent:'center',gap:3}}>
                    <Feather name="home" size={25}  style={{color:focused ? '#ED6A11' : '#000'}}/>
                    <Text style={{fontFamily:'Poppins-Medium',  color:focused ? '#ED6A11' : '#000'}}>Home</Text>
                </View>
            ),
            }}/>
            <Tab.Screen name="Category" component={Category}  options={{tabBarIcon: ({focused }) => (
              <View style={{ display:'flex', alignItems:'center', justifyContent:'center',gap:3}}>
                <Feather name="grid" size={25} style={{color:focused ? '#ED6A11' : '#000'}} />
                <Text style={{fontFamily:'Poppins-Medium', color:focused ? '#ED6A11' : '#000'}}>Category</Text>
              </View>
            ),
            }}/>
            <Tab.Screen name="Cart" component={Cart}  options={{tabBarIcon: ({focused }) => (
              <View style={{ display:'flex', alignItems:'center', justifyContent:'center',gap:3}}>
                <Feather name="shopping-bag" size={25} style={{color:focused ? '#ED6A11' : '#000'}} />
                <Text style={{fontFamily:'Poppins-Medium', color:focused ? '#ED6A11' : '#000'}}>Cart</Text>
              </View>
            ),
            }}/>
            <Tab.Screen name="Profile" component={Profile}  options={{tabBarIcon: ({focused }) => (
              <View style={{ display:'flex', alignItems:'center', justifyContent:'center',gap:3}}>
                <Octicons name="person" size={25} style={{color:focused ? '#ED6A11' : '#000'}} />
                <Text style={{fontFamily:'Poppins-Medium', color:focused ? '#ED6A11' : '#000'}}>Profile</Text>
              </View>
            ),
            }}/>

        </Tab.Navigator>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );

}

import {NavigationContainer} from '@react-navigation/native';
import { createNativeStackNavigator} from '@react-navigation/native-stack';
import ResetPassword from '../src/auth/resetpassword';
import TermsService from '../src/screen/acount/termsServices';
import Success from '../src/screen/successmessage/successMessage';
import Category from '../src/screen/category/category';
import ProductDetails from '../src/screen/product/details';
import WishList from '../src/screen/wishList/wishList';
import SplashScreen from '../src/screen/splash-screen/splash';
import Toast from 'react-native-toast-message';

const Stack = createNativeStackNavigator();
function Tabs() {
  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="SplashScreen" component={SplashScreen} options={{headerShown: false }}/>
        <Stack.Screen name="Test" component={Test} options={{headerShown: false }}/>
        <Stack.Screen name="Home" component={BottomTab} options={{headerShown: false }}/>
        <Stack.Screen name="Order" component={Order} options={{headerShown: false }}/>
        <Stack.Screen name="Product" component={Product} options={{headerShown: false }}/>
        <Stack.Screen name="FeatureProduct" component={FeatureProduct} options={{headerShown: false }}/>
        <Stack.Screen name="Category" component={BottomTab} options={{headerShown: false }}/>
        <Stack.Screen name="GetStarted" component={GetStarted} options={{headerShown: false }}/>
        <Stack.Screen name="Login" component={Login} options={{headerShown: false }}/>
        <Stack.Screen name="OTP" component={OTP} options={{headerShown: false }}/>
        <Stack.Screen name="Signup" component={SignUp} options={{headerShown: false }}/>
        <Stack.Screen name="ForgetPassword" component={ForgetPassword} options={{headerShown: false }}/>
        <Stack.Screen name="ResetPassword" component={ResetPassword} options={{headerShown: false }}/>
        <Stack.Screen name="EditProfile" component={EditProfile} options={{headerShown: false }}/>
        <Stack.Screen name="TermsService" component={TermsService} options={{headerShown: false }}/>
        <Stack.Screen name="Cart" component={BottomTab} options={{headerShown: false }}/>
        <Stack.Screen name="ProductDetails" component={ProductDetails} options={{headerShown: false }}/>
        <Stack.Screen name="WishList" component={WishList} options={{headerShown: false }}/>
        <Stack.Screen name="Success" component={Success} options={{headerShown: false }}/>
      </Stack.Navigator>
      <Toast ref={(ref) => Toast.setRef(ref)}/>
    </NavigationContainer>
  );
}



export default Tabs;
