import {StyleSheet} from 'react-native';

const categori = StyleSheet.create({
    categoriWrapper:{
         display:'flex', flexDirection:'row',gap:15, flexWrap:'wrap', marginTop:15, alignItems:'flex-start', justifyContent:'center',
    },
    categoriBox:{
        textAlign:'center', display:'flex', flexDirection:'column',gap:8,alignItems:'center', justifyContent:'center',
    },
    categoriImage:{
        backgroundColor:'#F0F0F0',width:'100%', height:80,padding:8, borderRadius:10,
    },
    image:{
        width:'100%',height:'100%',objectFit:'cover',
    },

});

export default categori;
