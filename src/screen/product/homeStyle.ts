import {StyleSheet} from 'react-native';

const StyleHome = StyleSheet.create({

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
  shadow:{
    shadowColor:'#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.32,
    shadowRadius: 5.46,
    elevation: 9,
    backgroundColor:'#fff',
  },
  // app-bar
  appbar:{
    display:'flex',
    paddingHorizontal:15,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    width:'100%',
    paddingRight:85,
    backgroundColor:'transparent',
  },
  avtar:{
    width:50,
    height:50,
    overflow:'hidden',
    objectFit:'cover',
    backgroundColor:'transparent',

  },
  captionwraper:{
    position:'absolute',
    left:0,
    right:0,
    top:0,
    bottom:0,
    margin:'auto',
    height:'100%',
    width:'100%',
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    gap:8,
},
Capheading:{
    textShadowColor: 'rgba(0, 0, 0, 0.59)',
    textShadowOffset: {width: -1, height: 4},
    color:'#fff',
    fontWeight:'900',
    letterSpacing:0.9,
    fontSize:30,
    lineHeight:30,
},
subtitle:{
    textShadowColor: 'rgba(0, 0, 0, 0.59)',
    textShadowOffset: {width: -1, height: 4},
    color:'#fff',
    fontWeight:'700',
    fontSize:12,
    letterSpacing:0.4,
    lineHeight:12,
},
bgimage:{
  width:200,height:200,
},

scrollViewContent: {
  padding: 20,
},

spnirbutton:{
  alignItems:'center',
  justifyContent:'center',
  backgroundColor:'#ED6A11',
  borderRadius:8,
  marginTop:0,
  padding:0,
  textAlign:'center',
  fontSize:30,
  width:30,
},
inputStyle:{
  alignItems:'center',
  justifyContent:'center',
  backgroundColor:'#ED6A11',
  borderRadius:0,
  marginHorizontal:2,
  paddingTop:5,
  width:20,
  fontSize:20,
  fontFamily:'Poppins-SemiBold',
  padding:0,
},

});

export default StyleHome;
