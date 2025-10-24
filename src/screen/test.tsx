/* eslint-disable react-native/no-inline-styles */
import React, { useCallback, useMemo, useRef } from 'react';
import { Text,View ,SafeAreaView,StatusBar, Image, TouchableOpacity,} from 'react-native';
import styles from '../../assets/style';
import {BottomSheetModal,BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import home from './home/style';

function Test(){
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
    <SafeAreaView style={styles.container}>
      <StatusBar  backgroundColor="transparent" translucent={true} barStyle="dark-content"/>
        <View className="flex-1 bg-Secondary">
          <Text>Test page</Text>
          <TouchableOpacity onPress={handlePresentModalPress}  className=" rounded-[18px] bg-Darktext w-[50px] h-[50px] items-center justify-center ">
              <View className="flex items-center justify-center w-full flex-row gap-2">
                <View className="relative -top-[1px]">
                  <Image source={require('../../assets/image/settings.png')} className=" relative" />
                </View>
              </View>
          </TouchableOpacity>
          <BottomSheetModal
                  ref={bottomSheetModalRef}
                  index={2}
                  snapPoints={snapPoints}
                  onChange={handleSheetChanges}
                  handleIndicatorStyle={home.handleIndicator}
                  backdropComponent={renderBackdrop}
                  backgroundStyle={home.backgroundStyle}
                >
                <Text>Awesome 🎉</Text>
          </BottomSheetModal>
        </View>
    </SafeAreaView>
  );
}



export default Test;
