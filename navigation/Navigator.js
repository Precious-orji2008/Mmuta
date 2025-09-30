import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Welcome } from '../screens/Authentication/Welcome';
import { SignUp } from '../screens/Authentication/SignUp';
import { Login } from '../screens/Authentication/Login';
import { Home } from '../screens/user/Home';
import { MainLayout } from '../components/MainLayout';
import { Chat } from '../screens/user/Chat';

const Stack = createNativeStackNavigator();

const Navigator = () => {
    return(
        <Stack.Navigator initialRouteName='Welcome'>
            <Stack.Screen name="Welcome" component={Welcome} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="MainLayout" component={MainLayout} />
            <Stack.Screen name="Chat" component={Chat} />
        </Stack.Navigator>
    )
}

export default Navigator;
