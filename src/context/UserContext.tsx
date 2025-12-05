import React, { createContext, useState, useContext } from 'react';


const UserContext = createContext(null);


export const UserProvider = ({ children }: any) => {
const [user, setUser] = useState({ loggedIn: false });
const [moodHistory, setMoodHistory] = useState([] as any[]);


const addMood = (entry: any) => setMoodHistory(prev => [entry, ...prev]);


return (
  <UserContext.Provider value={{ user, setUser, moodHistory, addMood } as any}>
    {children}
  </UserContext.Provider>
);

}
export const useUser = () => useContext(UserContext);