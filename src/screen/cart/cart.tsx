
/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,TouchableOpacity,Image} from 'react-native';
import styles from '../../../assets/style';

import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { TouchableRipple } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HorizentalProdutc from '../../../component/productSlider/horizentalProduct';
import PropductCarosul from '../../../component/productSlider/carosul';


const DATA = [
    {
      title: 'First Item',
      url:require('../../../assets/image/category2.png'),
      quantity:'3 pieces',
      price:'$34',

    },
    {
      title: 'First Item',
      url:require('../../../assets/image/category3.png'),
      quantity:'3 pieces',
      price:'$34',

    },
  ];

function Cart(){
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
                <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>Checkout</Text>
                <Text className="text-[14px]  text-[#7A7A7A] p-0 m-0 leading-[18px]" style={{fontFamily:'Poppins-Regular'}}>Check and pay your order.</Text>
            </View>
        </View>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}  refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} style={{ backgroundColor:'#fff'}} />
            }
            >
            <View className="mt-7 mx-2 ">
                <Text className="text-[18px]  text-Darktext p-0 m-0 mx-4 leading-[22px]" style={{fontFamily:'Poppins-SemiBold'}}>Order Details</Text>
                {DATA.map((item: any) =>{
                    return (
                        <View >
                            <HorizentalProdutc uri={item.url} title={item.title} quantity={item.quantity} price={item.price} width={100}/>
                        </View>
                    );
                })}
            </View>
            {/* product section */}
            <View className="px-4 py-8 bg-Lightgrey ">
                <View className="flex flex-row justify-between px-3 mb-3">
                    <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] " style={{fontFamily:'Poppins-SemiBold'}}>Before you checkout</Text>
                </View>
                <PropductCarosul/>
            </View>
            <View>
                <TouchableOpacity className="bg-white items-center flex-row px-6 py-5 border-b border-b-Lightgrey  justify-start">
                    <Ionicons name="pricetag-outline" size={20} color="#ED6A11" style={{ marginRight:10}}/>
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[25px] " style={{fontFamily:'Poppins-Medium'}}>Apply Coupon</Text>
                    <Ionicons name="chevron-forward-circle-outline" size={20} color="#D2D2D2" style={{ marginLeft:'auto'}}/>
                </TouchableOpacity>
                <TouchableOpacity className="bg-white items-center flex-row px-6 py-5  justify-start">
                    <Ionicons name="close-circle-outline" size={20} color="#ED6A11" style={{ marginRight:10}}/>
                    <Text className="text-[16px]  text-Darktext p-0 m-0 leading-[25px] " style={{fontFamily:'Poppins-Medium'}}>Cancellation Policy</Text>
                    <Ionicons name="chevron-forward-circle-outline" size={20} color="#D2D2D2" style={{ marginLeft:'auto'}}/>
                </TouchableOpacity>
            </View>
            <View className="bg-[#F7F5F5] px-6 py-2 rounded-tl-[30px] rounded-tr-[30px]">
                <Text  className="text-[17px]  text-Darktext p-0 m-0 leading-[20px] my-6" style={{fontFamily:'Poppins-SemiBold'}}>Payment Summary</Text>
                <View className="flex flex-row justify-between items-center mb-2">
                    <Text  className="text-[16px]  text-[#A4A3A3] p-0 m-0 leading-[20px] mb-2" style={{fontFamily:'Poppins-Medium'}}>Items</Text>
                    <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-Medium'}}>₹3500.00</Text>
                </View>
                <View className="flex flex-row justify-between items-center mb-2">
                    <Text  className="text-[16px]  text-[#A4A3A3] p-0 m-0 leading-[20px] mb-2" style={{fontFamily:'Poppins-Medium'}}>Discount </Text>
                    <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-Medium'}}>-₹100.00</Text>
                </View>
                <View className="flex flex-row justify-between items-center mb-2 border-t border-[#DFDFDF] pt-5">
                    <Text  className="text-[16px]  text-[#A4A3A3] p-0 m-0 leading-[20px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Total </Text>
                    <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-Medium'}}> ₹3400.00</Text>
                </View>
            </View>

        </ScrollView>
        <View className=" fixed bottom-0 z-10">
            <View className="bg-white px-4 pb-3">
                <View className="mt-4 mb-0 pb-0 rounded-full overflow-hidden ">
                    <TouchableRipple  onPress={() => navigation.navigate('Success')}  rippleColor="rgba(0,0, 0, 0.75)" className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center ">
                        <View className="flex items-center justify-center w-full flex-row gap-2">
                        <Text className="text-white m-0 p-0 text-[17px]  uppercase flex items-center" style={{fontFamily:'Poppins-SemiBold'}}>Place Order</Text>
                        <View className="relative -top-[1px]"><Ionicons name="arrow-forward" size={24} color="#fff"/></View>
                        </View>
                    </TouchableRipple>
                </View>
            </View>
        </View>
    </SafeAreaView>

  );
}



export default Cart;
