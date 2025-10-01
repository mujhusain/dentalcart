import { createSlice } from '@reduxjs/toolkit';

type AuthState = {
    isAuthenticated: boolean;
    user: string | null;
    loading: boolean;
    token : string | null;
    error: string | null;
}

const AuthInitialState: AuthState = {
    isAuthenticated: false,
    user: null,
    loading: false,
    token:null,
    error: null
}




const authSlice = createSlice({
    name: 'auth',
    initialState: AuthInitialState,
    reducers: {
        setLoginDetails: (state, action) => {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user;
            state.loading = action.payload.loading;
            state.error = action.payload.error;
        }
    }
})

export const { setLoginDetails} = authSlice.actions
export default authSlice.reducer