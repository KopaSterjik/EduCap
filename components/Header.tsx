import { Text, View, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Good day. Stepan</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#e80303ff",
    height: 60,
  },
  label: {
    fontSize: 24,
    marginTop: 15,
    marginLeft: 15,
    fontFamily: "MontBoldItalic",
  },
});
