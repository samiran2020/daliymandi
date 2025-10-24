/* eslint-disable react-native/no-inline-styles */

import React from 'react';
import { Text, View,Image} from 'react-native';
import styles from './productStyle';
import { TouchableRipple } from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';

function VerticalProduct(){
  const navigation = useNavigation();
  return (

      <View style={styles.boxContainer} >
        <View style={styles.box}>
          <View style={styles.productImage}>
              <Image source={require('../assets/image/product.jpg')} style={styles.Image} />
          </View>
          <View style={styles.productInfo}>
            <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}> Patanjali Sooji</Text>
            <View style={styles.productContent}>
              <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
              <Text style={{fontFamily:'Poppins-Regular', color:'#FD3815', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
            </View>
            <View style={styles.cartButton}>
              <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" style={styles.cartButtonBody} >
                  <View style={styles.Button}>
                    <Feather name="shopping-cart" size={20} color="#fff"/>
                    <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16}}>Add to Cart</Text>
                  </View>
              </TouchableRipple>
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <View style={styles.productImage}>
              <Image source={require('../assets/image/product.jpg')} style={styles.Image} />
          </View>
          <View style={styles.productInfo}>
            <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}> Patanjali Sooji</Text>
            <View style={styles.productContent}>
              <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
              <Text style={{fontFamily:'Poppins-Regular', color:'#FD3815', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
            </View>
            <View style={styles.cartButton}>
              <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" style={styles.cartButtonBody} >
                  <View style={styles.Button}>
                    <Feather name="shopping-cart" size={20} color="#fff"/>
                    <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16}}>Add to Cart</Text>
                  </View>
              </TouchableRipple>
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <View style={styles.productImage}>
              <Image source={require('../assets/image/product.jpg')} style={styles.Image} />
          </View>
          <View style={styles.productInfo}>
            <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}> Patanjali Sooji</Text>
            <View style={styles.productContent}>
              <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
              <Text style={{fontFamily:'Poppins-Regular', color:'#FD3815', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
            </View>
            <View style={styles.cartButton}>
              <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" style={styles.cartButtonBody} >
                  <View style={styles.Button}>
                    <Feather name="shopping-cart" size={20} color="#fff"/>
                    <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16}}>Add to Cart</Text>
                  </View>
              </TouchableRipple>
            </View>
          </View>
        </View>
        <View style={styles.box}>
          <View style={styles.productImage}>
              <Image source={require('../assets/image/product.jpg')} style={styles.Image} />
          </View>
          <View style={styles.productInfo}>
            <Text style={{fontFamily:'Poppins-Medium', color:'#333333', fontSize:16, textTransform:'capitalize'}}> Patanjali Sooji</Text>
            <View style={styles.productContent}>
              <Text style={{fontFamily:'Poppins-SemiBold', color:'#333333', fontSize:20, textTransform:'capitalize'}}>₹33</Text>
              <Text style={{fontFamily:'Poppins-Regular', color:'#FD3815', fontSize:16, textTransform:'uppercase', textDecorationLine:'line-through'}}>M.R.P.₹35</Text>
            </View>
          </View>
          <View style={styles.cartButton}>
            <TouchableRipple  onPress={() => navigation.navigate('Login')}  rippleColor="rgba(0,0, 0, 0.75)" style={styles.cartButtonBody} >
                <View style={styles.Button}>
                  <Feather name="shopping-cart" size={20} color="#fff"/>
                  <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:16}}>Add to Cart</Text>
                </View>
            </TouchableRipple>
          </View>
        </View>
      </View>

  );
}



export default VerticalProduct;
