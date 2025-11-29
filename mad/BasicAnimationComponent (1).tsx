import React, {Component} from 'react';
import { Text, View, StyleSheet, Image, Animated,TouchableOpacity } from 'react-native';

interface BasicAnimationState{
  animatedValue: Animated.Value;
}

const position = new Animated.ValueXY({x:0, y:0})
Animated.spring(position,
{
  toValue:{x:200,y:500},
  speed: 1,
  bounciness:20,
  useNativeDriver:false,
}).start()
class BasicAnimationComponent extends Component<{}, BasicAnimationState>{
constructor(props: {})
{
  super(props);
  this.state={
    animatedValue: new Animated.Value(0),
  };
}
//defining a function for animation
startBasicAnimation = () =>
{
Animated.timing(this.state.animatedValue,
{
  toValue:1,
  duration: 1000,
  useNativeDriver: false,
  }).start()
};

render(){
  const {animatedValue} = this.state;
  const animatedStyle ={
    opacity: animatedValue,
  };


 return(
   <View style={styles.container}>
   <Animated.View style={[styles.box, animatedStyle]}>
   <Text style={styles.text}>Animation</Text>
   </Animated.View>
   <TouchableOpacity onPress={this.startBasicAnimation}>
  <Text style={styles.button}>Start Animation</Text>
   </TouchableOpacity>
   </View>
  );
}

}
const styles = StyleSheet.create({
  container: {
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'orange'
    },
  box: {
    width: 200,
    height: 200,
    backgroundColor:"green",
    justifyContent:'center',
    alignItems:'center',
  },
  text:{
    color:'orange'
  },
  button:{
    marginTop:20,
    padding: 10,
    backgroundColor:'aqua',
    borderRadius:5,
  }
  
});

export default BasicAnimationComponent;


