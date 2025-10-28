import { ImageBackground, ImageSourcePropType, StyleSheet, View, ViewStyle } from 'react-native';
import { ReactNode } from 'react';


export default function Container(props:{children: ReactNode, bgImage?: ImageSourcePropType, containerStyle?: ViewStyle}) {

    if(!!props.bgImage){
        return ( 
            <ImageBackground
                source={props.bgImage}//require('../assets/background.png')} // or { uri: 'https://example.com/bg.jpg' }
                style={[styles.container, props.containerStyle]}
                resizeMode="stretch"//"cover" // or "contain", "stretch", "repeat", "center"
                >
                    {props.children}
            </ImageBackground> );
    }

    return (
        <View style={[styles.container, props.containerStyle]}>
            {props.children}
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    alignItems: 'center',
    justifyContent: 'center',
  }
});
