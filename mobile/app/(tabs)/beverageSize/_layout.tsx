import { Stack } from "expo-router";

export default function BeverageLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            {/* <Stack.Screen name="index" options={{title: "Beverages2"}}/> */}
            <Stack.Screen
                name="addBeverageSize"
                //name="beverageSizes"
                
                options={{
                    title: "Beverage Size",
                    presentation: 'modal',
                }}
            />
        </Stack>
    );
}