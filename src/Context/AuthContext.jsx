import { createContext, useEffect, useState } from "react";
import GetUserData from "../Services/GetUserData";
import { is } from "zod/v4/locales";
import { set } from "zod";

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  // ✅ Initialize login state based on token presence
  const [isLogged, setIsLogged] = useState(
    localStorage.getItem("token") != null
  );
  const [userData, setUserData] = useState(null);

  async function getDataUser(){
    let res = await GetUserData();
    if (res) {
      setUserData(res);
      console.log(res);
      console.log(res.message);
      
    }
  }
  useEffect(() => {
    if (isLogged) {
      getDataUser();
    }
  }, [isLogged]);

  return (
    <AuthContext.Provider value={{ isLogged, setIsLogged ,userData, setUserData }}>
      {children}
    </AuthContext.Provider>
  );
}
