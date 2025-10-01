import * as React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screen/Login/Login';
import colors from '../constants/colors';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
    </Stack.Navigator>
  );
}

export default RootStack;