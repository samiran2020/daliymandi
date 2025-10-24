/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { Text,View ,Image, TouchableOpacity} from 'react-native';
import product from './product';
// import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import InputSpinner from 'react-native-input-spinner';
import { useNavigation } from '@react-navigation/native';

function HorizentalProdutc(this: any, props:any){
    // console.log('props>>>', props)
    const [isButtonVisible, setIsButtonVisible] = useState(true);
    const navigation = useNavigation();
  return (
    <TouchableOpacity style={[product.productBox, product.horizentalBox]} onPress={() => navigation.navigate('ProductDetails')}>
        <View style={{...product.hrizentalImage, width: props.width }}>
            <Image source={props.uri} style={product.image} />
        </View>
        <View style={product.productContent}>
            <View>
                <Text style={{fontFamily:'Poppins-Medium', fontSize:17,color:'#1E1E1E', lineHeight:24}}>{props.title}</Text>
                <Text style={{fontFamily:'Poppins-Regular', fontSize:14,color:'#7A7A7A'}}>{props.quantity}</Text>
            </View>
            <View style={[ product.horizentalPriceBox]}>
                <View style={[product.harizentalprice]}>
                    <Text style={{fontFamily:'Poppins-Medium', fontSize:16,color:'#1E1E1E', lineHeight:24}}>{props.price}</Text>
                </View>
                <View style={[product.hrizentalbutton]}>
                    <InputSpinner
                        max={23}
                        min={1}
                        step={1}
                        buttonStyle={product.spnirbutton}
                        textColor={'#fff'}
                        inputStyle={product.inputStyle}
                        buttonTextColor={'#fff'}
                        style={{backgroundColor:'#ED6A11', width:80,borderRadius:10}}
                        skin="clean"
                        buttonFontSize={25}
                    />
                </View>
            </View>
        </View>
    </TouchableOpacity>
  );
}



export default  HorizentalProdutc;
