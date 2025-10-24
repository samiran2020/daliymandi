import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  boxContainer:{
    display:'flex',
    flexDirection:'row',
    paddingVertical:20,
    paddingHorizontal:15,
    gap:15,
    justifyContent:'space-around',
    alignItems:'flex-start',
    flexWrap:'wrap',
    paddingBottom:100,
  },
  box:{
    width:'48%', backgroundColor:'#F8F6F6',borderRadius:10,
    display:'flex',
    alignItems:'center',
    justifyContent:'center',marginBottom:25,
  },
  productImage:{
    backgroundColor:'#fff',
    padding:10,
    borderWidth:2,
    borderColor:'#F8F6F6',
    borderStyle:'solid',
    borderRadius:10,
    overflow:'hidden',
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    width:'100%',
  },
  Image:{
    objectFit:'cover',
    width:'100%',
  },
  productInfo:{
    textAlign:'center',width:'100%',
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    textTransform:'capitalize',
    paddingTop:15,
    position:'relative',
  },
  productContent:{
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    flexDirection:'row',
    gap:10,
  },
  cartButton:{
    overflow:'hidden',width:'100%', paddingHorizontal:17, position:'relative', marginBottom:-15,borderRadius:50,
  },
  cartButtonBody:{
    backgroundColor:'#FD3815', width:'100%', textAlign:'center',borderRadius:50, display:'flex',
    justifyContent:'center', alignItems:'center',flexDirection:'row',overflow:'hidden',
  },
  Button:{
    display:'flex',justifyContent:'center', alignItems:'center',flexDirection:'row', paddingHorizontal:15,
    paddingVertical:8, gap:5,
  },

});

export default styles;
