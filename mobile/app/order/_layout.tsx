import { Stack } from "expo-router";

export default function OrderLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen
                name="createOrder"                
                options={{
                    title: "Order Beverages",
                    headerBackTitle: "",
                    presentation: 'modal',
                    headerShown: false
                    
                }}
            />
        </Stack>
    );
}