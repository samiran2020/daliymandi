/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import { Dimensions, Image,  View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const width = Dimensions.get('window').width;

const DATA = [
    {
        title:'Lena Logic',
        img:require('../../assets/image/hero-banner.jpg'),

    },
];

type ItemProps = { img:any};

  const Item = ({img}: ItemProps) => (
    <View style={{borderRadius:20, marginHorizontal:10}}>
      <Image source={img} style={{width:'100%', height:'100%', objectFit:'cover', borderRadius:20}}/>
    </View>
  );

function Slider() {

  return (
    <View style={{ flex: 1 }}>
            <Carousel
                loop
                width={width}
                height={width / 2}
                autoPlay={true}
                data={DATA}
                scrollAnimationDuration={1500}
                autoPlayInterval={3000}
                onSnapToItem={(data) => console.log('current index:', data)}
                // renderItem={({data}:any) => (
                //     <View
                //         style={{
                //             flex: 1,
                //             borderWidth: 1,
                //             justifyContent: 'center',
                //         }}
                //     >
                //         <Text style={{ textAlign: 'center', fontSize: 30 }}>
                //             {data}
                //         </Text>
                //     </View>
                // )}
                renderItem={({item}) => <Item img={item.img} />}
            />
        </View>
  );
}

export default Slider;
