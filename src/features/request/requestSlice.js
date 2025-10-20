import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  method: "GET",
  url: "",
  body: {},
  headers: {},
  response: null,
  status: "",
  activeTab: "body",
};

const requestSlice = createSlice({
  name: "request",
  initialState,
  reducers: {
    setMethod: (state, action) => { state.method = action.payload; },
    setUrl: (state, action) => { state.url = action.payload; },
    setBody: (state, action) => { state.body = action.payload; },
    setHeaders: (state, action) => { state.headers = action.payload; },
    setResponse: (state, action) => { state.response = action.payload; },
    setStatus: (state, action) => { state.status = action.payload; },
    setActiveTab: (state, action) => { state.activeTab = action.payload; },
  },
});

export const {
  setMethod,
  setUrl,
  setBody,
  setHeaders,
  setResponse,
  setStatus,
  setActiveTab,
} = requestSlice.actions;

export default requestSlice.reducer;
