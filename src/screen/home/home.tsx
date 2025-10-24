/* eslint-disable react-hooks/exhaustive-deps */

/* eslint-disable react-native/no-inline-styles */
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Text,View ,SafeAreaView,StatusBar, ScrollView, TouchableOpacity, Image, RefreshControl} from 'react-native';
import home from './style';
import {Appbar,Badge, Searchbar} from 'react-native-paper';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import Categories from '../../../component/categories/categories';
import Slider from '../../../component/slider/slider';
import ProductCarosul from '../../../component/productSlider/carosul';
import Produtc from '../../../component/productSlider/produtc';
import {BottomSheetModal,BottomSheetBackdrop, BottomSheetScrollView} from '@gorhom/bottom-sheet';
import Location from '../../../component/selectDropdown/Location';
import { Checkbox } from 'react-native-paper';

const DATA = [
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
  {
    title: 'First Item',
    url:require('../../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',

  },
];

const data = [
  {
    title: 'filter name here ',

  },
  {
    title: 'filter name here',

  },
  {
    title: 'filter name here',

  },
  {
    title: 'filter name here',

  },
  {
    title: 'filter name here',

  },
  {
    title: 'filter name here',

  },
];


function Home(){
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);


const bottomSheetModalRef = useRef<BottomSheetModal>(null);
const snapPoints = useMemo(() => ['25%', '50%', '70%','95%'], []);
const handlePresentModalPress = useCallback(() => {
  bottomSheetModalRef.current?.present();
}, []);

// const handleCloseSheet = () => bottomSheetModalRef.current?.close();
 const handleSheetChanges = useCallback((index: number) => {
  console.log('handleSheetChanges', index);
}, []);

const [checked, setChecked] = useState(false);

const renderBackdrop = useCallback(
  (props:any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={0}
      appearsOnIndex={1}
      style={[
        props.style,
        {
          backgroundColor: 'rgba(0,0, 0, 0.75)', top:-40,
        },
      ]}
    />
  ),
  []
);

// render
const renderItem = useCallback(
  (item:any) => (
    <View key={item} className="flex flex-row items-center p-0 relative -left-2">
       <Checkbox
      status={checked ? 'checked' : 'unchecked'}
      onPress={() => {
        setChecked(!checked);
      }}
      color="#ED6A11"
      />
      <Text className="text-lg text-[#000]" style={{fontFamily:'Poppins-Regular',}}>{item.title}</Text>
    </View>
  ),
  []
);

  return (
    <SafeAreaView style={home.container}>
      <StatusBar  backgroundColor="#000" translucent={false} barStyle="light-content"/>
            <View style={home.container}>
                <View className=" fixed top-0 left-0 right-0 bg-Secondary pb-3" >
                  <View className=" pt-6 pb-[25px] z-10  relative top-0"   >
                    <Appbar style={home.appbar}>
                        <View style={{display:'flex',flexDirection:'row',gap:8, justifyContent:'center',alignItems:'center', width:'auto'}}>
                          {/* <Avatar.Image size={49} source={require('../../../assets/image/avter.jpg')} style={home.avtar}/> */}
                          <Location />
                        </View>
                        <View className="flex flex-row items-center gap-2">
                            <TouchableOpacity className="relative mr-3"  onPress={() => navigation.navigate('WishList')}>
                              <Badge className="bg-lightOrange w-6 h-6 text-sm rounded-full border border-Secondary absolute -right-4 -top-3 z-10" style={{fontFamily:'Poppins-Medium'}}>0</Badge>
                              <Feather name="heart" size={24} color="#4A4A4A"/>
                            </TouchableOpacity>
                            <TouchableOpacity className="relative mr-3"  onPress={() => navigation.navigate('Cart')}>
                              <Badge className="bg-darkOrange w-6 h-6 text-sm rounded-full border border-Secondary absolute -right-4 -top-3 z-10" style={{fontFamily:'Poppins-Medium'}}>3</Badge>
                              <Feather name="shopping-bag" size={24} color="#4A4A4A"/>
                            </TouchableOpacity>
                            {/* <Avatar.Image size={50} source={require('../../../assets/image/avter.jpg')} style={home.avtar}/> */}
                        </View>
                    </Appbar>
                  </View>
                  <View className="flex flex-row w-full justify-around px-[15px]  -mt-6 z-10 items-center relative">
                    <View className=" w-[85%] bg-white rounded-[18px] mr-2" style={home.searchbox} >
                      <Searchbar
                        placeholder="Search"
                        onChangeText={setSearchQuery}
                        value={searchQuery}
                        className="w-full bg-white rounded-[18px] h-[50]"
                        style={{ color:'#333333', fontSize:16, textTransform:'capitalize'}}
                        iconColor="#D0D0D0"
                        placeholderTextColor="#C1BFBF"
                        clearIcon="14px"
                      />
                    </View>
                    <TouchableOpacity onPress={handlePresentModalPress}  className=" rounded-[18px] bg-Darktext w-[50px] h-[50px] items-center justify-center ">
                        <View className="flex items-center justify-center w-full flex-row gap-2">
                          <View className="relative -top-[1px]">
                            <Image source={require('../../../assets/image/settings.png')} className=" relative" />
                          </View>
                        </View>
                    </TouchableOpacity>
                  </View>
                </View>
                <ScrollView contentContainerStyle={{ flexGrow:1 }}  refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh}  />
                }>
                  {/* slider section */}
                  <View className=" mt-2">
                    <Slider/>
                  </View>
                  {/* categori Section */}
                  <View className="px-4 py-5">
                    <View className="flex flex-row justify-between px-1">
                      <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Bold'}}>Shop by Categories</Text>
                      <TouchableOpacity onPress={() => navigation.navigate('Category')}>
                        <Text className="text-[16px]  text-darkOrange p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Regular'}} >View All</Text>
                      </TouchableOpacity>
                    </View>
                    <Categories width={'21%'}/>
                  </View>
                  {/* new product section */}
                  <View className="px-4 py-5">
                    <View className="flex flex-row justify-between px-1 mb-3">
                      <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Bold'}}>New Product</Text>
                      <TouchableOpacity onPress={() => navigation.navigate('Product')}>
                        <Text className="text-[16px]  text-darkOrange p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Regular'}}>View All</Text>
                      </TouchableOpacity>
                    </View>
                    <ProductCarosul/>
                  </View>
                 {/* promo  banner section */}
                  <View className="bg-[#FDE9DC] px-3 flex flex-row  justify-between py-1 items-center m-3 rounded-[15px] p-4">
                    <View className="w-[75%]">
                        <Text className="whitespace-normal flex-wrap  text-Darktext text-lg leading-6 mb-3"
                        style={{fontFamily:'Poppins-Bold'}}>In Store or online your health & safety is our priority</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Product')} className=" p-4 bg-darkOrange flex  w-[120px] items-center justify-center rounded-[15px]">
                          <Text className="whitespace-normal flex-wrap  text-white text-sm "
                          style={{fontFamily:'Poppins-Regular'}}>Shop Now</Text>
                        </TouchableOpacity>
                    </View>
                    <View className="w-[80px] relative -left-7 -bottom-6">
                      <Image source={require('../../../assets/image/category5.png')} className=" relative object-cover object-center" />
                    </View>
                  </View>
                  {/* product */}
                  <View className="px-4 py-5">
                    <View className="flex flex-row justify-between px-1 mb-3">
                      <Text className="text-[20px]  text-Darktext p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Bold'}}>Featured Products</Text>
                      <TouchableOpacity onPress={() => navigation.navigate('FeatureProduct')}>
                        <Text className="text-[16px]  text-darkOrange p-0 m-0 leading-[25px]" style={{fontFamily:'Poppins-Regular'}}>View All</Text>
                      </TouchableOpacity>
                    </View>
                    <View className="flex flex-row items-center justify-center flex-wrap ">
                      {DATA.map((item: any) =>{
                        return (

                            <TouchableOpacity  onPress={() => navigation.navigate('Product')} className="w-1/2 p-1">
                              <Produtc uri={item.url} title={item.title} quantity={item.quantity} price={item.price} width={160}/>
                            </TouchableOpacity>
                        );
                       })}
                    </View>
                  </View>
                </ScrollView>
                <BottomSheetModal
                  ref={bottomSheetModalRef}
                  index={2}
                  snapPoints={snapPoints}
                  onChange={handleSheetChanges}
                  handleIndicatorStyle={home.handleIndicator}
                  backdropComponent={renderBackdrop}
                  backgroundStyle={home.backgroundStyle}
                >
                {/* <Text>Awesome 🎉</Text> */}
                  <BottomSheetScrollView>
                       <View className="px-6 pt-2 pb-2 border-b border-Lightgrey">
                          <Text className="text-lg text-[25px] text-[#000]" style={{fontFamily:'Poppins-SemiBold',}}>Filter</Text>
                       </View>
                       <View className="p-4 pl-6 border-b border-Lightgrey">
                        <Text  className="text-lg text-md text-[#000]" style={{fontFamily:'Poppins-SemiBold',}}>Brand</Text>
                          {data.map(renderItem)}
                       </View>
                       <View className="p-4 pl-6">
                        <Text className="text-lg text-md text-[#000]" style={{fontFamily:'Poppins-SemiBold',}}>Price</Text>
                          {data.map(renderItem)}
                       </View>
                  </BottomSheetScrollView>
               </BottomSheetModal>
            </View>
    </SafeAreaView>
  );
}

export default Home;
