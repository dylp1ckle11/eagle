import { StyleSheet, Text, View, Image, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://waapple.org/wp-content/uploads/2021/06/Untitled-design-20-e1745534545813-658x677.png' }}
        style={styles.image}
      />
      <Text style={styles.titleText}>Grocery Shopping List</Text>
      <Button styles={styles.button}
        title="Go to List"
        onPress={() => navigation.navigate('AddNote')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 2,
    marginTop: 10,
    borderRadius: 10,
  },
  image: {
    height: 320,
    width: 320,
  },
  titleText: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 20,
    backgroundColor: 'lightgreen',
    padding: 8,
  },
  button: {
    borderRadius: 10,
    
  }
});