import { Size } from '@/constants/common';
import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { RelativePathString, router } from 'expo-router';
import { ReactNode } from 'react';


type menuItem = {
    label: string,
    icon: ReactNode,
    onClick?: () => void,
    navigation?: RelativePathString
}

export const menuIcon = {
    color: 'black',
    size: Size.icon.small
}

export const sideMenu: menuItem[] = [
    {
        label: 'Beverages',
        navigation: "/beverage", 
        onClick: ()=> router.navigate( "/beverage"),
        icon: <Entypo name="drink" size={menuIcon.size} color={menuIcon.color} />
    },
    {
        label: 'Beverage Sizes',
        navigation: "/beverageSize", 
        onClick: ()=> router.navigate( "/beverageSize"),
        icon:<MaterialCommunityIcons name="format-size" size={menuIcon.size} color={menuIcon.color} />
    },
    {
        label: 'Orders',
        navigation: "/order", 
        onClick: ()=> router.navigate( "/order"),
        icon: <FontAwesome6 name="money-check-dollar" size={menuIcon.size} color={menuIcon.color} />
    },
    // {
    //     label: 'Logout',
    //     navigation: "(auth)/sign-in", 
    //     onClick: onLogout,//router.navigate("(auth)/sign-in"),
    //     icon: <MaterialCommunityIcons name="exit-run" size={size} color={color} />
    // }
]