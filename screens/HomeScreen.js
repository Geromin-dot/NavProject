import { Image, Text, View,  StyleSheet, TextInput, ScrollView, Button } from 'react-native';
import { useFonts } from 'expo-font';

const HomeScreen = ({ navigation, route }) => {
  const { userName } = route.params || { userName: "User" };

  return (
     <ScrollView style={styles.scrollView}>
      <View style={styles.container}>

          <Text style={styles.text}>Welcome User!</Text>
          <Text style={styles.paragraph}>User, welcome to MyCompany. As a member, you have access to information, resources, and products designed to help physicians navigate the complex healthcare space. Browse our list of member-only discounts here. </Text>


          <View style={styles.buttonContainer}>
            <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
          </View>

          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3hs_9p-YB6J5oapa4L9pBKUDRqSRpj7GjPw&s' }}
            style={styles.image}
          />
          <Image
            source={{ uri: 'https://www.nestlehealthscience.us/sites/g/files/lpfasj861/files/2024-06/FINAL%20P-%20GLP-1%20Asset%20-%20NEWSROOM%20-%20TEXT%201%20%281%29.jpg' }}
            style={styles.image}
          />
          <Image
            source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7M3lnqfx3Yh-KGsExALKYTpnwQ20nKC5j3g&s' }}
            style={styles.image}
          />
      </View>
    </ScrollView>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    padding: 20,
    borderRadius: 5,
  },
  text: {
    color: '#0065fcff',
    fontSize: 50,
    fontFamily: 'Inter-Bold',
    marginTop: 70,
  },
  buttonContainer: {
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    marginTop: 20,
  },
  buttonText: {
    color: '#ffffffff',
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },
  paragraph: {
    color: '#000000ff',
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginTop: 10,
    textAlign: 'justify',
    lineHeight: 30,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 5,
    marginTop: 20,
  },
  scrollView: {
    marginTop: 20,
  },
});
