/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { StyleSheet } from 'react-native';
import { Text,View} from 'react-native';
import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
 import Octicons from 'react-native-vector-icons/Octicons';
  const emojisWithIcons = [
    {title: '₹10'},
    {title: '₹20'},
    {title: '₹40'},
    {title: '₹80'},
  ];

  function Quantity(){
    return (
        <SelectDropdown
            data={emojisWithIcons}
            onSelect={(selectedItem, index) => {
            console.log(selectedItem, index);
            }}
            renderButton={(selectedItem, isOpened) => {
            return (
                <View style={styles.dropdownButtonStyle}>
                {/* <Icon name={selectedItem.icon} style={styles.dropdownButtonIconStyle} /> */}
                    {/* <Octicons name="location" size={24} color="#ED6A11" style={{marginRight:5}}/> */}
                    <Text style={{...styles.dropdownButtonTxtStyle, fontFamily:'Poppins-Regular',fontSize:16,color:'#1E1E1E'}}>
                        {(selectedItem && selectedItem.title) || 'Select Quantity'}
                    </Text>
                    <Icon name={isOpened ? 'chevron-up' : 'chevron-down'} style={styles.dropdownButtonArrowStyle} />
                </View>
            );
            }}
            renderItem={(item, index, isSelected) => {
            return (
                <View style={{...styles.dropdownItemStyle, ...(isSelected && {backgroundColor: '#F7931E'})}}>
                {/* <Icon name={item.icon} style={styles.dropdownItemIconStyle} /> */}
                    <Text style={{...styles.dropdownItemTxtStyle,  fontFamily:'Poppins-Regular',fontSize:16,color:'#1E1E1E'}}>{item.title}</Text>
                </View>
            );
            }}
            showsVerticalScrollIndicator={false}
            dropdownStyle={styles.dropdownMenuStyle}
        />
    );
}
export default Quantity;

  const styles = StyleSheet.create({
    dropdownButtonStyle: {
      width: 250,
      height: 50,
      backgroundColor: '#FFECDC',
      borderRadius: 12,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 12,
    },
    dropdownButtonTxtStyle: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      color: '#151E26',
    },
    dropdownButtonArrowStyle: {
      fontSize: 28,
      color:'#1E1E1E',
    },
    dropdownButtonIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },
    dropdownMenuStyle: {
      backgroundColor: '#E9ECEF',
      borderRadius: 8,
    },
    dropdownItemStyle: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf:'center',
    },
    dropdownItemTxtStyle: {
      flex: 1,
      fontSize: 18,
      fontWeight: '500',
      borderBottomColor:'#DFDFDF',
      borderBottomWidth:1,
      paddingHorizontal:20,
      paddingVertical:10,
    },
    dropdownItemIconStyle: {
      fontSize: 28,
      marginRight: 8,
    },
  });
