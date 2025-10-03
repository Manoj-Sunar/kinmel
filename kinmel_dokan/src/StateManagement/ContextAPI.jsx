import { createContext, useState } from "react"

export const Context = createContext();





export const WrapperProvider = ({ children }) => {



      const [selectSizes, setSelectedSizes] = useState({});
      const [selectColor, setSelectColor] = useState({});

      const [modalOpen, setModalOpen] = useState(false);






      ;

      return (
            <Context.Provider value={{

                  selectSizes, setSelectedSizes,
                  selectColor, setSelectColor,
                  modalOpen, setModalOpen,
            }}>
                  {children}
            </Context.Provider>
      );
}