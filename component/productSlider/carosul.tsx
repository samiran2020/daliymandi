/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import {  FlatList,  TouchableOpacity, View } from 'react-native';
import Produtc from './produtc';
// import Carousel from 'react-native-reanimated-carousel';

// const width = Dimensions.get('window').width;
// const {width,height } = Dimensions.get('window');

const DATA = [
    {
      title: 'First Item',
      url:require('../../assets/image/product1.png'),
      quantity:'3 pieces',
      price:'$34',
    },
    {
      title: 'Second Item',
      url:require('../../assets/image/product1.png'),
      quantity:'3 pieces',
      price:'$34',
    },
    {
      title: 'Third Item',
      url:require('../../assets/image/product1.png'),
      quantity:'3 pieces',
      price:'$34',
    },
    {
        title: 'Third Item',
        url:require('../../assets/image/product1.png'),
        quantity:'3 pieces',
        price:'$34',
    },
    {
    title: 'Third Item',
    url:require('../../assets/image/product1.png'),
    quantity:'3 pieces',
    price:'$34',
    },
  ];

  type ItemProps = {title: string,url:string,quantity:string,price:string};
  const Item = ({title,url,quantity,price}: ItemProps) => (
    <TouchableOpacity  style={{width:170,  justifyContent:'center',alignItems:'center', marginLeft:10}}>
      <Produtc uri={url} title={title} quantity={quantity} price={price} width={150}/>
    </TouchableOpacity>
  );

function PropductCarosul() {
  return (
    <View>
        <View>
            <FlatList
              data={DATA}
              renderItem={({item}) => <Item title={item.title} url={item.url} quantity={item.quantity} price={item.price}  />}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
        </View>
    </View>
  );
}

export default PropductCarosul;
