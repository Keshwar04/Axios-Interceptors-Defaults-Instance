import React from "react";
import { instance } from "./axios/instance";
import axios from "axios";

const App = () => {
  const fetchData = async () => {
    try {
      const data = await axios.get("products");
      console.log(data);
    } catch (e) {
      console.log(e);
    }
  };

  fetchData();

  return <div>App</div>;
};

export default App;
