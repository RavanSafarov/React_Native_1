import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ProfileCard from './companents/ProfileCard';
export default function App() {
  return (
    <View style={styles.container}>
      <ProfileCard name="Ravan" city="Baku" language="C++,React"/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2f529e',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
