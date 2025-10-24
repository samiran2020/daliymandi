/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import { Divider} from 'react-native-paper';
import {View ,SafeAreaView,StatusBar,ScrollView, Text, RefreshControl } from 'react-native';
import categorypage from './style';
import {BottomSheetModal,BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import Categories from '../../../component/categories/categories';

function Category(){
const navigation = useNavigation();
const [searchQuery, setSearchQuery] = React.useState('');
const [refreshing, setRefreshing] = React.useState(false);
const onRefresh = React.useCallback(() => {
  setRefreshing(true);
  setTimeout(() => {
    setRefreshing(false);
  }, 2000);
}, []);
  return (
    <SafeAreaView style={categorypage.container}>
        <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className=" px-4 pt-10 pb-3 flex-row items-start z-10 bg-Secondary ">
          <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Bold'}}>Shop by Categories</Text>
        </View>
        <ScrollView contentContainerStyle={{ flexGrow:1 }}  refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh}  />
          }>
          <View className="px-4 py-7">
            <View className="flex flex-col justify-between">
              <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Grocery & Kitchen</Text>
              <Categories  width={'22%'}/>
            </View>
          </View>
          <Divider />
          <View className="px-4 py-7">
            <View className="flex flex-col justify-between">
              <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Snacks & Drinks</Text>
              <Categories  width={'22%'}/>
            </View>
          </View>
          <Divider />
          <View className="px-4 py-7">
            <View className="flex flex-col justify-between">
              <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Household Essentials</Text>
              <Categories  width={'22%'}/>
            </View>
          </View>
          <Divider />
        </ScrollView>
    </SafeAreaView>
  );
}



export default Category;


