import { Dimensions, StyleSheet} from 'react-native';
const {width,height } = Dimensions.get('window');

const product = StyleSheet.create({

    productBox:{ backgroundColor:'#fff', borderWidth:1, borderColor:'#DFDFDF', borderRadius:15,padding:10, minHeight:230},
    wishIcon:{ position:'absolute', right:10, top:10},

    productImage:{ backgroundColor:'#FAFAFA',width:'100%',height:100, padding:0, borderRadius:10, display:'flex',
    alignItems:'center', justifyContent:'center',position:'relative'},

    image:{width:'100%',height:'100%',objectFit:'contain'},

    productContent:{marginTop:10},

    pricingBox:{ display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between' },

    Price:{width:'50%'},

    addbutton:{width:'50%',display:'flex', flexDirection:'row', alignItems:'flex-end', justifyContent:'flex-end'},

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
// horizental product css
horizentalBox:{
  backgroundColor:'#fff',
  borderRadius:0, display:'flex',
  flexDirection:'row',
   minHeight:100, padding:0, paddingVertical:15, borderWidth:0,
   gap:15,paddingHorizontal:15,

},

  harizentalprice:{width:'48%'},

  hrizentalbutton:{
    width:'50%',
  },
  hrizentalImage:{backgroundColor:'#F0F0F0',width:'100%',height:100, padding:0, borderRadius:10, display:'flex',
    alignItems:'center', justifyContent:'center',position:'relative',borderWidth:1, borderColor:'#F0F0F0', overflow:'hidden'},

  horizentalPriceBox:{ display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between',},

});

export default product;
