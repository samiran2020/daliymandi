import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({

 container: {
    flex:1,
    backgroundColor:'white',
    position:'relative',
  },
  //  tab Page
  tabItem:{
    width: 60,
    height: 60,
    borderRadius:20,
    textAlign:'center',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
  },

 TopTab:{
  width:150,
    height: 80,
    borderRadius:0,
    display:'flex',
    alignItems:'center',
    textAlign:'center',
  },

  searchbox:{
    shadowColor: '#C7C7C7',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation:10,
  },
  profileImage:{
    maxWidth:100,
    maxHeight:100,
    overflow:'hidden',
    borderRadius:30,
  },
  activeBorder:{
     borderRightWidth:2,
     borderRightColor:'red',
  }
});

export default styles;
