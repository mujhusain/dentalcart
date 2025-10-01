import { combineReducers } from 'redux';
import authReducer from '../features/authSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer } from 'redux-persist';

const persistConfig = {
  key: "user",
  storage: AsyncStorage,
};

const persistedUserReducer = persistReducer(persistConfig, authReducer);

const rootReducer = combineReducers({
  auth: persistedUserReducer,
});

export default rootReducer;