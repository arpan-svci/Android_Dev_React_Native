import React from "react";
import { JSX } from "react";

import { View, Text, useColorScheme } from 'react-native'
import tw from 'twrnc';
import {
    SafeAreaProvider,
} from 'react-native-safe-area-context';

function AppPro(): JSX.Element {
    const isDarkMode = useColorScheme() === 'dark'
    return (
        <SafeAreaProvider>
            <View style={tw`flex-1 justify-center items-center`}>
                <Text style={isDarkMode ? {color: "#FFFFFF"} : {color:"#da0b0bff"}}>
                    Hello World
                </Text>
            </View>
        </SafeAreaProvider>
    );
};

export default AppPro