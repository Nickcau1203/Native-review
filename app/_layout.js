import { Stack } from "expo-router";

export default Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: "#1E90ff" },
                headerTintColor: "#fff",
                headerTitleStyle: { fontWeight: "bold" },
            }}
        />
    );
}