import {StyleSheet} from 'react-native';

const categorypage = StyleSheet.create({

 container: {
    flex:1,
    backgroundColor:'#fff',
    position:'relative',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  handleIndicator: {
    width: 106, // Customize width
    height: 4, // Customize height
    borderRadius: 10, // Customize border radius
    backgroundColor: '#F0F0F0', // Customize color
  },
  backgroundStyle: {
    borderTopLeftRadius:50, // Customize top-left radius
    borderTopRightRadius:50, // Customize top-right radius
    backgroundColor:'#fff',
  },


});

export default categorypage;
