/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */

import React, { useEffect, useRef, useState ,useCallback, useMemo} from 'react';
import {View , Dimensions,SafeAreaView,StatusBar,ScrollView, Text,Image ,TouchableOpacity, FlatList, RefreshControl,Alert, Modal, Pressable } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import HomeStyle from './homeStyle';
import Feather from 'react-native-vector-icons/Feather';
import {BottomSheetModal,BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useNavigation} from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import { Divider } from 'react-native-paper';
import PropductCarosul from '../../../component/productSlider/carosul';
import InputSpinner from 'react-native-input-spinner';
import Quantity from '../../../component/selectDropdown/Quantity';

const width = Dimensions.get('window').width;

const DATA = [
    {
        img:require('../../../assets/image/product1.png'),
    },
    {
      img:require('../../../assets/image/product2.png'),
    },
    {
        img:require('../../../assets/image/product3.png'),
    },
];

const details = [
  {
    title: 'Description',
    details:'Binge on these exquisite bites of pure Masala magic! With hints of cumin, coriander, chili powder, onion, and garlic, Lay’s India’s Magic Masala is a one-way ticket to a world of exploding flavours. Experience this one-of-a-kind snack and indulge in the boldness of the Masala spice blend.Lays India’s Magic Masala chips are perfect for any occasion. From the quick snack breaks at work, to the impromptu get-togethers, this snack is perfect to binge on.',

  },
  {
    title: 'Ingredients',
    details:'Potato, edible vegetable oil (palmolein, rice bran oil), *seasoning (~spices and condiments, iodized salt, maltodextrin, black salt, sugar, tomato powder, acidity regulators (330, 296, 334), flavour (natural and nature identical flavouring substances), anticaking agent (551), color (160c)),As flavouring agent. ~Contains Onion and Garlic.',

  },
  {
    title: 'Manufacturer Details',
    details:'Pepsi Co Food Village-Channo, Patiala-Sangrur Road, PO Bhawanigarh, Dist-Sangrur, Punjab',

  },
  {
    title: 'Return Policy',
    details:'This Item is non-returnable. For a damaged, defective, incorrect or expired item, you can request a replacement within 72 hours of delivery.In case of an incorrect item, you may raise a replacement or return request only if the item is sealed/ unopened/ unused and in original condition.',

  },
];

type ItemProps = { img:any};

  const Item = ({img}: ItemProps) => (
    <View className="pb-8 pt-3">
      <Image source={img} style={{width:'100%', height:'100%', objectFit:'contain'}}/>
    </View>
  );

function ProductDetails(){
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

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
            <TouchableOpacity onPress={() => navigation.navigate('Product')} className="mr-2">
                <Feather name="arrow-left" size={25} color="#333333" style={{marginLeft:'auto'}} />
            </TouchableOpacity>
            <View>
                <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[30px]" style={{fontFamily:'Poppins-Medium'}}>Item Details</Text>
            </View>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow:1 }}  refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh}  />
        }>
            <View style={{ borderBottomRightRadius:30, borderBottomLeftRadius:30 }} className="bg-Secondary">
              <Carousel
                  loop
                  width={width}
                  height={300}
                  autoPlay={true}
                  data={DATA}
                  scrollAnimationDuration={1500}
                  autoPlayInterval={3000}
                  // eslint-disable-next-line @typescript-eslint/no-shadow
                  onSnapToItem={(DATA:any) => console.log('current index:', DATA)}
                  renderItem={({item}) => <Item img={item.img} />}
              />
            </View>
            <View className="py-5 px-4">
                <Text style={{fontFamily:'Poppins-SemiBold', fontSize:20,color:'#1E1E1E',lineHeight:28}}>Lay's India's Magic Masala Potato Chips</Text>

                <View className="flex flex-row items-center gap-3 mt-1">
                  <Text style={{fontFamily:'Poppins-SemiBold', fontSize:20,color:'#1E1E1E',lineHeight:28}}>₹80</Text>

                  <Text style={{fontFamily:'Poppins-Regular', fontSize:16,color:'#ED6A11', textAlign:'center',textDecorationLine:'line-through'}}>M.R.P. ₹95</Text>

                  <Text style={{fontFamily:'Poppins-Regular', fontSize:16,color:'#7A7A7A', textAlign:'center'}}>Inclusive of all taxes</Text>
                </View>

                <View className="flex flex-row items-center mt-2 justify-between">
                  <View className="pb-8">
                    <Text style={{fontFamily:'Poppins-Regular', fontSize:16,color:'#7A7A7A', marginBottom:5}}>Package Volume</Text>
                    <Quantity/>
                  </View>
                  <View>
                    <InputSpinner
                      max={23}
                      min={0}
                      step={1}
                      buttonStyle={HomeStyle.spnirbutton}
                      textColor={'#fff'}
                      inputStyle={HomeStyle.inputStyle}
                      buttonTextColor={'#fff'}
                      style={{backgroundColor:'#ED6A11', width:80,borderRadius:10}}
                      skin="clean"
                      buttonFontSize={25}
                  />
                  </View>
                </View>
                <Divider/>
                <View>
                {details.map((item: any) =>{
                  return (
                    <>
                      <View className="py-3">
                        <Text style={{fontFamily:'Poppins-SemiBold', fontSize:17,color:'#1E1E1E',lineHeight:28, marginBottom:10}}>{item.title}</Text>
                        <Text style={{fontFamily:'Poppins-Regular', fontSize:14,color:'#7A7A7A', lineHeight:20}}>
                          {item.details}
                        </Text>
                      </View>
                      <Divider/>
                    </>
                  );
                })}
                </View>
            </View>
            {/* product section */}
            <View className="px-4 pt-0 pb-8">
                <View className="flex flex-row justify-between px-3 mb-3">
                    <Text className="text-[18px]  text-Darktext p-0 m-0 leading-[25px] " style={{fontFamily:'Poppins-SemiBold'}}>Related Product</Text>
                </View>
                <PropductCarosul/>
            </View>
        </ScrollView>
        <View  className="flex flex-row justify-between items-center px-4 py-2 border-t border-Lightgrey">
            <View className="text-center">
              <Text style={{fontFamily:'Poppins-Regular', fontSize:16,color:'#7A7A7A', textAlign:'center'}}>Total Price</Text>
              <Text style={{fontFamily:'Poppins-SemiBold', fontSize:20,color:'#1E1E1E',textAlign:'center', lineHeight:22}}>₹80</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Cart')} className=" bg-darkOrange py-3 px-5  flex flex-row  items-center rounded-full">
              <Feather name="shopping-cart" size={20} color="#fff"/>
              <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16, marginLeft:8}}>Add to Cart</Text>
            </TouchableOpacity>
        </View>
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
        {/* <Modal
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
        </Pressable> */}
    </SafeAreaView>
  );
}



export default ProductDetails;


