import { createContext, useState } from "react";

export const CounterContext = createContext();

export default function CounterContextProvider({children}) {
    const [counter, setCounter] = useState(0);

   return <CounterContext.Provider value={{counter, setCounter}}>{/* in this line value must be an object {counter:counter,setCounter: setCounter} but in oop of js if we have key as same as value we can write it as{counter,setCounter} */}
        {children}
    </CounterContext.Provider>
}















 