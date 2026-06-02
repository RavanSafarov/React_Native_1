import { StyleSheet, Text, View } from 'react-native';
export default function ProfileCard({name,city,language}){
    return(
      <View style={styles.container}>
      <Text>My name is {name}</Text>
      <Text>The city, where i living is {city}</Text>
      <Text>My favorite language is {language}</Text>
      </View>
    );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edf0f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});