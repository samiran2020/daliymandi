/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import styles from '../../assets/style';
import { useState } from 'react';
// import Carousel from 'react-native-reanimated-carousel';

// const width = Dimensions.get('window').width;
// const {width,height } = Dimensions.get('window');

const DATA = [
    {
      title: 'First Item',
      uri:require('../../assets/image/category1.png'),
    },
    {
      title: 'Second Item',
      uri:require('../../assets/image/category2.png'),
    },
    {
      title: 'Third Item',
      uri:require('../../assets/image/category3.png'),
    },
    {
        title: 'Third Item',
        uri:require('../../assets/image/category4.png'),
    },
    {
    title: 'Third Item',
    uri:require('../../assets/image/category5.png'),
    },
    {
        title: 'First Item',
        uri:require('../../assets/image/category1.png'),
      },
      {
        title: 'Second Item',
        uri:require('../../assets/image/category2.png'),
      },
      {
        title: 'Third Item',
        uri:require('../../assets/image/category3.png'),
      },
      {
          title: 'Third Item',
          uri:require('../../assets/image/category4.png'),
      },
      {
      title: 'Third Item',
      uri:require('../../assets/image/category5.png'),
      },
      {
        title: 'Third Item',
        uri:require('../../assets/image/category3.png'),
      },
      {
          title: 'Third Item',
          uri:require('../../assets/image/category4.png'),
      },
      {
      title: 'Third Item',
      uri:require('../../assets/image/category5.png'),
      },
  ];



  const Item = ({img,title}: any) => (
    <TouchableOpacity style={{width:50,  justifyContent:'center',alignItems:'center'}} 
   >
      <View style={{display:'flex',flexDirection:'column', gap:5, marginBottom:12}}>
            <View style={{height:50,width:50,borderRadius:6,overflow:'hidden', backgroundColor:'#fff'}}>
                 <Image source={img} style={{objectFit:'cover', width:'100%', height:'100%'}} />
            </View>
            <Text style={{textAlign:'center', lineHeight:15,fontFamily:'Poppins-Medium', fontSize:12,color:'#1E1E1E'}}>{title}</Text>
      </View>
    </TouchableOpacity>
  );

function CategoriFilter() {
  const [isActive, setIsActive] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent:'center',alignItems:'center' }}>
        <View>
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.title} img={item.uri} onPress={() => setIsActive(!isActive)}  activeOpacity={1} style={[ isActive && styles.activeBorder]} />}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
                pagingEnabled
            />
        </View>
    </View>
  );
}

export default CategoriFilter;


