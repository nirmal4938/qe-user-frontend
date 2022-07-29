import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user:
    localStorage.getItem("user") != null
      ? JSON.parse(localStorage.getItem("user"))
      : {
          user: {
            uuid: "",
            first_name: "",
            last_name: "",
            date_of_birth: "",
            email: "",
            address: "",
            gender: "",
            role: "",
            is_verified: "",
            is_beta_user: "",
          },
          session: {},
        },
};

export const UserSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    setUser(state, action) {
      console.log(action.payload);
      localStorage.setItem("user", JSON.stringify({ ...action.payload }));
      state.user = { ...action.payload };
    },

    setProfilePicture(state, action) {
      state.user.user.profile_picture = action.payload;
      localStorage.setItem("user", JSON.stringify(state.user));

      return state;
    },

    resetUserSlice(state) {
      window.localStorage.removeItem("user");
      state.user = initialState.user;
      return { ...state };
    },

    setVerified(state, action) {},
  },
});

// Action creators are generated for each case reducer function
export const { setUser, resetUserSlice, setVerified, setProfilePicture } =
  UserSlice.actions;

export default UserSlice.reducer;
