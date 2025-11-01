/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text, TouchableOpacity,Button } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import tw from 'twrnc';
import React, { useState } from 'react';

const ClassyComponent = () => {
  const [counter, setCounter] = useState(0);

  const incrementCounter = () => {
    setCounter(prevCounter => prevCounter + 1);
  };

  return (
    <View style={tw`flex-1 justify-center items-center p-5`}>
      <Text style={tw`text-2xl mb-5`}>Counter: {counter}</Text>
      <View style={tw`flex flex-row justify-between w-32`}>
        <Text
          style={tw`bg-blue-500 p-2 rounded text-white w-12 text-center`}
          onPress={incrementCounter}
        >
          +
        </Text>
        <Text
          style={tw`bg-red-500 p-2 rounded text-white w-12 text-center`}
          onPress={() => setCounter(prevCounter => prevCounter - 1)}
        >
          -
        </Text>
      </View>
    </View>
  );
};

const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <AppContent /> */}
      <ClassyComponent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
