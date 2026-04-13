import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
}

export interface AuthState {
    user: UserState | null;
    accessToken: string | null;
    refreshToken: string | null;
}

const storedUser = localStorage.getItem('dashboard_user');
const storedAccessToken = localStorage.getItem('dashboard_access_token');
const storedRefreshToken = localStorage.getItem('dashboard_refresh_token');

const initialState: AuthState = {
    user: storedUser ? JSON.parse(storedUser) : null,
    accessToken: storedAccessToken || null,
    refreshToken: storedRefreshToken || null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(state, action: PayloadAction<AuthState>) {
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.refreshToken = action.payload.refreshToken;
            if (action.payload.user) {
                localStorage.setItem('dashboard_user', JSON.stringify(action.payload.user));
            } else {
                localStorage.removeItem('dashboard_user');
            }
            if (action.payload.accessToken) {
                localStorage.setItem('dashboard_access_token', action.payload.accessToken);
            } else {
                localStorage.removeItem('dashboard_access_token');
            }
            if (action.payload.refreshToken) {
                localStorage.setItem('dashboard_refresh_token', action.payload.refreshToken);
            } else {
                localStorage.removeItem('dashboard_refresh_token');
            }
        },
        logout(state) {
            state.user = null;
            state.accessToken = null;
            state.refreshToken = null;
            localStorage.removeItem('dashboard_user');
            localStorage.removeItem('dashboard_access_token');
            localStorage.removeItem('dashboard_refresh_token');
        },
    },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
