import { createSlice } from "@reduxjs/toolkit";
import { decodeJwt } from "../services/api";

const token = localStorage.getItem("userToken");
const initialUser = token ? decodeJwt(token) : null;

const initialState = {
  token: token || null,
  user: initialUser,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, user } = action.payload;
      state.token = token;
      state.user = user;
      localStorage.setItem("userToken", token); 
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("userToken"); 
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
