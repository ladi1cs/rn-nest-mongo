import { StyleSheet, TextInput, View } from "react-native";
import { ThemedView } from "../ThemedView";
import { ThemedText } from "../ThemedText";
import { Colors } from "@/constants/Colors";

interface InputProps {
    text: string | undefined;
    label?: string;
    isPassword?: boolean;
    onChange: (txt: string) => void;
    error?: string | undefined;
}
export default function Input(props: InputProps) {
    const { text, label, onChange, isPassword, error } = props;
      
    return (
        <ThemedView style={styles.titleContainer}>
            <ThemedText type="default">{label}</ThemedText>
            <TextInput
                style={[styles.input, error ? styles.inputError : undefined]}
                secureTextEntry={isPassword}
                onChangeText={onChange}
                value={text}
            />
            {error ? (
                <ThemedText style={styles.errorText}>{error}</ThemedText>
            ) : null}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
      width: '80%',
      paddingVertical: 10,
      alignContent: 'center',
      justifyContent:'center',
      backgroundColor:'transparent'
    },
    input: {
        height: 45, 
        width: '100%', 
        paddingHorizontal: 8,
        borderRadius: 7,
        borderColor: Colors.common.frame,  
        borderWidth: 1, 
        backgroundColor: Colors.common.background,
    },
    inputError: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        marginTop: 6,
        fontSize: 13,
    },
});