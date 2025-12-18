import { useContext } from "react";
import { LanguegeContext } from "../contexts/LanguegeContext";


export const useLang = () => {
  return useContext(LanguegeContext);
};