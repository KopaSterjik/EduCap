import { Text, View } from "react-native";
import Header from "../components/Header";
import { useFonts } from "expo-font";
export default function Index() {
  const [fontsLoaded] = useFonts({
    MontBold: require("../assets/fonts/Montserrat-Bold.ttf"),
    MontLight: require("../assets/fonts/Montserrat-Light.ttf"),
    MontBoldItalic: require("../assets/fonts/Montserrat-BoldItalic.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <View>
      <Header />
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
