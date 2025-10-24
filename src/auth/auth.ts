import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:'white',
        position:'relative',
      },
      //  Get-Started Page
      image: {
        flex:3,
        alignItems:'center',
        justifyContent:'center',
        position:'relative',
      },
      content:{
        flex:2,
        justifyContent:'flex-end',
        gap:10,
        paddingBottom:15,
      },
      //  Login Page
      imageLogin: {
        alignItems:'center',
        justifyContent:'center',
        position:'relative',
        flex:4,
      },

      loginForm:{
        flex:6,
      },
      signUp:{
        flex:6,
      },
      otpForm:{
        flex:5,
      },

  inputotp:{
    borderWidth:2,
    marginBottom:18,
    color:'#000',
    textDecorationLine:'none',
    fontSize:20,
    width:50,
    height:50,
    textAlign:'center',
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'center',
    paddingTop:8,
    position:'relative',
    fontFamily:'PoppinsMedium',
    borderRadius:60,
  },

  button:{
    display: 'flex',
    width:'100%',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:8,
    backgroundColor:'#53A53F',
    paddingHorizontal:20,
    paddingVertical:15,
    textAlign:'center',
  } ,

  loaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#fff',
  },
  loaderText: {
    marginTop: 10,
    fontSize: 18,
    color: '#333',
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },

});
export default styles;
