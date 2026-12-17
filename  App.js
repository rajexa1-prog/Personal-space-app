
import React from "react";
import { View, Text } from "react-native";

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#101827" }}>
      <Text style={{ color: "white", fontSize: 26, fontWeight: "bold" }}>
        PERSONAL SPACE
      </Text>
      <Text style={{ color: "white", marginTop: 10 }}>
        App is working!
      </Text>
    </View>
  );
}
