import { useState, useEffect } from "react";

const useOnlineStatus=()=>{
    // we will have to call the eventlistener for once and it will be in useEffect
   const [onlineStatus, setOnlineStatus] = useState(true);
    useEffect(()=>{
        window.addEventListener("online",()=>{
          setOnlineStatus(true);
        });
        window.addEventListener('offline', ()=>{
          setOnlineStatus(false)
        });
    },[]);
    // check online status and it will return the online status which is boolean

    return onlineStatus;
}

export default useOnlineStatus;