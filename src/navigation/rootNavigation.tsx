import * as React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screen/Login/Login';
import Product from '../screen/ProductDetails/Product';

const Stack = createNativeStackNavigator();

function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='Login' >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Product" component={Product} />
    </Stack.Navigator>
  );
}

export default RootStack;