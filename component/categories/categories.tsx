/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text,View ,SafeAreaView,StatusBar,Image, TouchableOpacity} from 'react-native';
import styles from '../../assets/style';
import {useNavigation} from '@react-navigation/native';
import categori from './style';

const DATA = [
    {
        title:'Lena Logic',
        img:require('../../assets/image/category1.png'),

    },
    {
        title:'Beth Binary',
        img:require('../../assets/image/category2.png'),

    },
    {
        title:'Ethan Byte',
        img:require('../../assets/image/category3.png'),

    },
    {
        title:'Beth Binary',
        img:require('../../assets/image/category4.png'),

    },
    {
        title:'Nina Netcode',
        img:require('../../assets/image/category5.png'),

    },
    {
        title:'Lena Logic',
        img:require('../../assets/image/category6.png'),

    },
    {
        title:'Beth Binary',
        img:require('../../assets/image/category7.png'),

    },
    {
        title:'Nina Netcode',
        img:require('../../assets/image/category8.png'),

    },

];

function Categories(props:any){
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
            <View style={categori.categoriWrapper}>
                {DATA.map((val: any) =>{
                return (
                    // <View className="w-1/4">
                    // <Text>{val.id}</Text>
                    // </View>
                    <TouchableOpacity style={{...categori.categoriBox, width: props.width}} onPress={() => navigation.navigate('Product')}>
                        <View style={categori.categoriImage}>
                            <Image source={val.img} style={categori.image}/>
                        </View>
                        <Text style={{fontFamily:'Poppins-Regular', fontSize:14,color:'#1E1E1E', textAlign:'center'}}>{val.title}</Text>
                    </TouchableOpacity>
                );
                })}
                {/* <Image source={require('../../assets/image/category1.png')} style={categori.image}/> */}
            </View>
    </SafeAreaView>
  );
}



export default Categories;
