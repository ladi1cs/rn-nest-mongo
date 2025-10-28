import React from "react";
import { TouchableOpacity, StyleSheet, TextStyle } from "react-native";
import { ThemedView } from "../ThemedView";
import { ThemedText } from "../ThemedText";
import { Colors } from "@/constants/Colors";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Size } from "@/constants/common";

interface HeaderProps {
    title: string;
    titleStyle?: TextStyle;
    onAddClick?: () => void;
}
export default function Header(props: HeaderProps) {
    const { title, onAddClick, titleStyle } = props;

     return (
        <ThemedView style={styles.titleContainer}>
            <ThemedText style={titleStyle || {}} type="title">{title}</ThemedText>
            {onAddClick && 
            <TouchableOpacity style={{paddingLeft: 50}} onPress={onAddClick}>
                <FontAwesome5 name="plus" size={Size.icon.large} color={Colors.common.default} />
            </TouchableOpacity>
            } 
        </ThemedView> 
    );
}

const styles = StyleSheet.create({
    titleContainer: {
      flexDirection: 'row',
      padding: 20,
      alignContent: 'center',
      justifyContent:'center',
      backgroundColor: 'transparent'
    },
});