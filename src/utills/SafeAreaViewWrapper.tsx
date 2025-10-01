import { SafeAreaView } from "react-native";

const SafeAreaViewWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <SafeAreaView style={{ flex: 1 }} >
            {children}
        </SafeAreaView>
    )
}

export default SafeAreaViewWrapper;