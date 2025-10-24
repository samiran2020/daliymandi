/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */

import React, { useEffect, useRef, useState ,useCallback, useMemo} from 'react';
import { Divider} from 'react-native-paper';
import {View ,SafeAreaView,StatusBar,ScrollView, Text,Image ,TouchableOpacity, FlatList, RefreshControl,Alert, Modal, Pressable } from 'react-native';
import HomeStyle from './homeStyle';
import Feather from 'react-native-vector-icons/Feather';
import {BottomSheetModal,BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import Produtc from '../../../component/productSlider/produtc';
import LottieView from 'lottie-react-native';
import Categories from '../../../component/categories/categories';
import CategoriFilter from '../../../component/categoriFilter/categoriFilter';

function Product(){
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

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
  const animationRef = useRef<LottieView>(null);

  useEffect(() => {
    animationRef.current?.play();
    animationRef.current?.play(30, 120);
  }, []);

  const [visible, setVisible] = React.useState(false);

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const containerStyle = {backgroundColor: 'white', padding: 20};
  const [modalVisible, setModalVisible] = useState(false);

const bottomSheetModalRef = useRef<BottomSheetModal>(null);
const snapPoints = useMemo(() => ['25%', '50%', '70%','95%'], []);
const handlePresentModalPress = useCallback(() => {
  bottomSheetModalRef.current?.present();
}, []);

// const handleCloseSheet = () => bottomSheetModalRef.current?.close();
 const handleSheetChanges = useCallback((index: number) => {
  console.log('handleSheetChanges', index);
}, []);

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

  return (
    <SafeAreaView style={HomeStyle.container}>
        <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className=" px-6 pt-10 pb-3 flex flex-row items-start z-20 bg-Secondary  justify-between">
          <View className="flex flex-row">
            <TouchableOpacity onPress={() => navigation.navigate('Category')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View>
                <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Medium'}}>Categori product name</Text>
            </View>
          </View>
        </View>
        <View className="w-[70px] h-screen bg-[#F2F2F2]  absolute left-0 z-10 pt-[90px] ">
          <CategoriFilter/>
        </View>
        <ScrollView contentContainerStyle={{ flexGrow:1 }}  refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh}  />
        }>
            <View className="flex flex-row items-center justify-center flex-wrap pl-[18%] pr-[3px] pt-[5px] pb-[85px]">
              {DATA.map((item: any) =>{
                return (
                  <View className="w-1/2 p-1 mb-2">
                    <Produtc uri={item.url} title={item.title} quantity={item.quantity} price={item.price} width={135}/>
                  </View>
                );
                })}
            </View>
        </ScrollView>
        {/* <BottomSheetModal
          ref={bottomSheetModalRef}
          index={2}
          snapPoints={snapPoints}
          onChange={handleSheetChanges}
          handleIndicatorStyle={HomeStyle.handleIndicator}
          backdropComponent={renderBackdrop}
          backgroundStyle={HomeStyle.backgroundStyle}
        >
          <Text>Awesome 🎉</Text>
        </BottomSheetModal> */}
        <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
          <View className="h-screen flex justify-center items-center" style={{backgroundColor:'rgba(0, 0, 0, 0.75)'}}>
            <Pressable onPress={() => setModalVisible(!modalVisible)} className="w-10 h-10 rounded-full bg-darkOrange flex items-center justify-center mb-2">
              <Ionicons name="close" size={25} color="#fff"/>
            </Pressable>
            <View className="bg-white w-[93%] h-[100%] max-h-[550px] rounded-xl">
              <ScrollView>
                <View className="px-3 py-7">
                  <View className="flex flex-col justify-between">
                    <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Grocery & Kitchen</Text>
                    <Categories  width={'21.8%'}/>
                  </View>
                </View>
                <Divider />
                <View className="px-3 py-7">
                  <View className="flex flex-col justify-between">
                    <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Snacks & Drinks</Text>
                    <Categories width={'21.8%'}/>
                  </View>
                </View>
                <Divider />
                <View className="px-3 py-7">
                  <View className="flex flex-col justify-between">
                    <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] mb-2" style={{fontFamily:'Poppins-SemiBold'}}>Household Essentials</Text>
                    <Categories width={'21.8%'}/>
                  </View>
                </View>
                <Divider />
              </ScrollView>
            </View>
          </View>
        </Modal>
        <Pressable  onPress={() => setModalVisible(true)} className=" absolute h-[80px] w-[80px] flex justify-center items-center  rounded-full bg-Darktext bottom-3 right-3 z-40">
          <View className="h-[50px] w-[50px] relative -mt-2">
            <LottieView
                ref={animationRef}
                source={require('../../../assets/categori-icon.json')}
                style={{flexGrow:1, width:50}}
                autoPlay
            />
          </View>
          <Text className="text-[9px]  text-white p-0 m-0 leading-[10px] uppercase" style={{fontFamily:'Poppins-Medium'}}>Categories</Text>
        </Pressable>
    </SafeAreaView>
  );
}



export default Product;


