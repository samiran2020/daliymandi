
/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,RefreshControl,TouchableOpacity,Image} from 'react-native';
import styles from '../../../assets/style';

import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import { TouchableRipple } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HorizentalProdutc from '../../../component/productSlider/horizentalProduct';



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

function WishList(){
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
            <TouchableOpacity onPress={() => navigation.navigate('Home')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View>
                <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Bold'}}>WishList</Text>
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
        </ScrollView>
        <View className=" fixed bottom-0 z-10">
            <View className="bg-white px-4 pb-3">
                <View className="mt-4 mb-0 pb-0 rounded-full overflow-hidden ">
                    <TouchableRipple  onPress={() => navigation.navigate('Cart')}  rippleColor="rgba(0,0, 0, 0.75)" className=" rounded-full bg-darkOrange w-full  h-16 items-center justify-center ">
                        <View className="flex items-center justify-center w-full flex-row gap-2">
                            <Feather name="shopping-cart" size={20} color="#fff"/>
                            <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16, marginLeft:8}}>Add to Cart</Text>
                        </View>
                    </TouchableRipple>
                </View>
            </View>
        </View>
    </SafeAreaView>

  );
}



export default WishList;
