import { useRef, useState, type PropsWithChildren } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet, Platform, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Size } from '@/constants/common';
//import { RelativePathString, router } from 'expo-router';
import { sideMenu, menuIcon } from '@/config/menuConfig';
import useLogout from '@/hooks/useLogout';

type Props = PropsWithChildren<{
  headerBgColor: { dark: string; light: string };
  showMenu?: boolean;
}>;

const windowHeight = Dimensions.get('window').height;

export default function AppHeader({
  children,
  showMenu,
  headerBgColor,
}: Props) {

  const { onLogout, error } = useLogout();

  const colorScheme = useColorScheme() ?? 'light';
  const slide = useRef(new Animated.Value(0)).current;
  const [open, setOpen] = useState(false);
  const menuWidth = 260;

  const toggle = () => {
    const next = !open;
    Animated.timing(slide, {
      toValue: next ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setOpen(next));
  };

  //const onMenuItemClick = (path: RelativePathString) => {
  const onMenuItemClick = (onClick: () => void) => {
    const next = !open;
    Animated.timing(slide, {
      toValue: next ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start(() => setOpen(next));
    // router.navigate(path);
    onClick();
  };

  const translateX = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [-menuWidth, 0],
  });

  const overlayOpacity = slide.interpolate({ inputRange: [0, 1], outputRange: [0, 0.45] });

  {/* IMPORTANT: Render the overlay & menu AFTER content so zIndex behaves properly */}
  {/* Dim overlay */}
  const renderMenuPanel = () => (
    <>
      <Animated.View
        pointerEvents={open ? "auto" : "none"} // overlay blocks touches only when open
        style={[
          styles.overlay,
          {
            opacity: overlayOpacity,
            zIndex: 5000,
            elevation: 5000,
          },
        ]}
      >
        <TouchableOpacity style={{ flex: 1 }} onPress={toggle} />
      </Animated.View>
      <Animated.View
        pointerEvents={open ? "auto" : "none"}
        style={[
          styles.menu,
          {
            width: menuWidth,
            transform: [{ translateX }],
            zIndex: 6000, // iOS
            elevation: 6000, // Android
          },
        ]}
      >   
        <Text style={{ paddingLeft: 30, paddingBottom: 10 }}>Menu</Text>     
        {sideMenu.map(mi => <TouchableOpacity
          //onPress={() => onMenuItemClick(()=> router.navigate(mi.navigation))} 
          onPress={() => onMenuItemClick(mi.onClick)}
          style={styles.menuItem}>
          {mi.icon}
          <Text style={{ paddingLeft: 10 }}>{mi.label}</Text>
        </TouchableOpacity>)}
    
        <TouchableOpacity onPress={onLogout} style={[styles.menuItem, {paddingTop: windowHeight - 350}]}>
          <MaterialCommunityIcons name="exit-run" size={menuIcon.size} color={menuIcon.color} />
          <Text> Logout</Text>
        </TouchableOpacity>
       
      </Animated.View>
      </>
  )
  return (
    <View style={styles.container}>
      <ThemedView style={[
        styles.header,
        { backgroundColor: headerBgColor[colorScheme] }
      ]}>
        {showMenu &&
          <TouchableOpacity onPress={toggle} style={styles.menuIcon}>
            <Ionicons name="menu" size={30} color="black" />
          </TouchableOpacity>}
      </ThemedView>
      {showMenu && renderMenuPanel()}
      <ThemedView style={styles.content}>
        {children}
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    height: Size?.height?.header,
    overflow: 'hidden',
  },
  // main content container — avoid overflow: 'hidden' here if you want children to show outside it
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    // DON'T set zIndex/elevation here unless required; children with higher zIndex can still appear above
    // overflow: 'visible' is the default, but make sure no parent sets it to 'hidden'
  },
  menuIcon: {
    position: "absolute",
    bottom: Platform.OS === "android" ? 10 : 5,
    left: 20,
    padding: 4,
    zIndex: 7000, // keeps icon tappable above content (but menu still above icon when open)
  },
  // overlay covers the screen and dims content
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#000",
  },
  menu: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "#f5f5f5",
    paddingTop: Platform.OS === "android" ? 48 : 64,
    paddingHorizontal: 16,

    // Shadows (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  menuTitle: { fontSize: 18, fontWeight: "600", marginBottom: 16 },
  menuItem: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: 'lightgray',
    flexDirection: 'row',
    alignItems: 'center'
  },
});