import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#121212",
    },
    appTitle: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        color: "white",
        marginBottom: 20,
    },
    addButton: {
        position: "absolute",
        bottom: 20,
        right: 20,
        backgroundColor: "#888888",
        padding: 15,
        borderRadius: 30,
        zIndex: 1,
    },
    listButton: {
        position: "absolute",
        bottom: 20,
        left: 20,
        backgroundColor: "#888888",
        padding: 15,
        borderRadius: 30,
        zIndex: 1,
    },
    content: {
        maxWidth: 400,
        width: "100%",
        alignSelf: "center",
    },
    songTitle: {
        fontSize: 18,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
        color: "white",
    },
    placeholderText: {
        fontSize: 16,
        textAlign: "center",
        color: "white",
        marginTop: 50,
    },
    cachedFiles: {
        marginBottom: 16,
    },
    cachedTitle: {
        fontSize: 16,
        fontWeight: "500",
        marginBottom: 8,
    },
    cachedFile: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 8,
        backgroundColor: "#2c2c2c",
        borderRadius: 4,
        marginBottom: 4,
    },
    fileItem: {
        flex: 1,
    },
    fileText: {
        color: "white",
    },

    controls: {
        marginTop: 20,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#121212",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#1e1e1e",
        borderBottomWidth: 1,
        borderBottomColor: "#333",
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "white",
    },
    modalContent: {
        flex: 1,
        padding: 20,
    },
});
