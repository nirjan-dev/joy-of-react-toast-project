import React from 'react';

export const ToastContext = React.createContext()
function ToastProvider({children}) {

  const [toastMessages, setToastMessages] = React.useState([])

  function addNewToast(toast){
    const newToastWithId = {
      ...toast,
      id: crypto.randomUUID()
    }
    setToastMessages([...toastMessages, newToastWithId])
  }

  function removeToast(id){
    const updatedToastMessages = toastMessages.filter(toast => toast.id !== id)
    setToastMessages(updatedToastMessages)
  }

  function resetToasts(){
    setToastMessages([])
  }

  return (
    <ToastContext.Provider value={{
   toastMessages,
   addNewToast,
   removeToast,
   resetToasts
  }}>{children}</ToastContext.Provider>
  );
}

export default ToastProvider;
