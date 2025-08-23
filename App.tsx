import {  StyleSheet ,Text,View } from 'react-native';

function App() {
 
  return (
    <View style={styles.container}>
      <Text>Hello, World!</Text>
      <Text>Welcome to the Habit Tracker App!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
