import { createSlice } from '@reduxjs/toolkit';

type AuthState = {
    isAuthenticated: boolean;
    user: string | null;
    loading: boolean;
    error: string | null;
}

const AuthInitialState: AuthState = {
    isAuthenticated: false,
    user: null,
    loading: false,
    error: null
}


const authSlice = createSlice({
    name: 'auth',
    initialState: AuthInitialState,
    reducers: {

    }
})

export const { } = authSlice.actions
export default authSlice.reducer