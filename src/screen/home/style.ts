import {StyleSheet} from 'react-native';

const home = StyleSheet.create({

 container: {
    flex:1,
    backgroundColor:'white',
    position:'relative',
  },
  card:{
    height:100,backgroundColor:'red',marginTop:5, textAlign:'center', justifyContent:'center',
    alignItems:'center',
  },
  // app-bar
  appbar:{
    display:'flex',
    paddingHorizontal:15,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    backgroundColor:'transparent',
    height:50,
  },
  avtar:{
    objectFit:'cover',
    backgroundColor:'transparent',
    borderRadius:200,
    overflow:'hidden',
  },
  // search
  searchbox:{
    shadowColor: '#C7C7C7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation:10,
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

export default home;
