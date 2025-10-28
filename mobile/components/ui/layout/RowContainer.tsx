import { StyleSheet, View, ViewStyle } from 'react-native';
import { ReactNode } from 'react';


export default function RowContainer(props:{children: ReactNode, containerStyle?: ViewStyle}) {

  return (   
    <View style={[styles.container, props.containerStyle]}>
       {props.children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',    
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
