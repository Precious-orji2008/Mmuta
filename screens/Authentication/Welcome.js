import React from 'react';
import {
  Text,
  StyleSheet,
  View,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import colors from "../../components/colors";

export const Welcome = ({ navigation }) => {
  return (
    // <ImageBackground
    //   source={require('../../assests/Images/background.png')}
    //   style={styles.container}
    // >
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('../../assests/Images/logo.png')}
          style={styles.logo}
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('SignUp')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
    // </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.backgroundColor,
    alignItems: 'center',
  },
  logoContainer: {
    borderWidth: 2,
    borderColor: 'black',
    borderStyle: 'solid',
    borderRadius: 100,
    overflow: 'hidden',
    marginBottom: 80,
    alignSelf: 'center',
    marginTop: 0,
    backgroundColor: 'black',
  },
  logo: {
    width: 150,
    height: 150,
  },
  button: {
    backgroundColor: colors.buttonPrimary,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
  },
  buttonText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
