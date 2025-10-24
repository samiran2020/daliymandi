/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { Text,View ,Image, TouchableOpacity} from 'react-native';
import product from './product';
import Octicons from 'react-native-vector-icons/Octicons';
// import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import InputSpinner from 'react-native-input-spinner';
import { useNavigation } from '@react-navigation/native';

function Produtc(this: any, props:any){
    // console.log('props>>>', props)
    const [isWishActive, setIsWishActive] = useState(true);
    const [isButtonVisible, setIsButtonVisible] = useState(true);
    const navigation = useNavigation();
  return (
    <TouchableOpacity style={product.productBox} onPress={() => navigation.navigate('ProductDetails')}>
        <View style={{...product.productImage, width: props.width}}>
            <Image source={props.uri} style={product.image} />
            <TouchableOpacity style={product.wishIcon}>
                <Octicons  name={isWishActive ? 'heart' : 'heart-fill'} size={24} color="#ED6A11"
                onPress={() => { isWishActive ? setIsWishActive(false) : setIsWishActive(true); }} />
            </TouchableOpacity>
        </View>
        <View style={product.productContent}>
            <View>
                <Text style={{fontFamily:'Poppins-Medium', fontSize:17,color:'#1E1E1E', lineHeight:24}}>{props.title}</Text>
                <Text style={{fontFamily:'Poppins-Regular', fontSize:14,color:'#7A7A7A'}}>{props.quantity}</Text>
            </View>
            <View style={product.pricingBox}>
                <View style={product.Price}>
                    <Text style={{fontFamily:'Poppins-Medium', fontSize:16,color:'#1E1E1E', lineHeight:24}}>{props.price}</Text>
                </View>
                <View style={product.addbutton}>
                    {isButtonVisible ? (
                        // <Button
                        // title="Click Me"
                        // onPress={() => setIsButtonVisible(false)}
                        // />
                        <TouchableOpacity onPress={() => setIsButtonVisible(false)}
                        style={{display:'flex', flexDirection:'row', alignItems:'center', backgroundColor:'#ED6A11', width:40,height:40, justifyContent:'center',
                            gap:5, borderRadius:100,
                        }}>
                            <Feather name="shopping-cart" size={14} color="#fff"/>
                            {/* <Text style={{fontFamily:'Poppins-Medium',color:'#fff', fontSize:14}}>Add</Text> */}
                        </TouchableOpacity>
                    ) : (
                        <View >
                            <InputSpinner
                                max={23}
                                min={0}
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
                    )}
                </View>
            </View>
        </View>
    </TouchableOpacity>
  );
}



export default Produtc;
