import { createContext, useContext, useState, useEffect } from "react";

const FriendsContext = createContext({
  id: 123,
  name: "Akshay",
  total: 100,
  expenses: [],
});

export const FriendsProvider = ({ children }) => {
  const [friends, setFriends] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("friends"));
    if (saved) setFriends(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("friends", JSON.stringify(friends));
  }, [friends]);

  return (
    <FriendsContext.Provider value={{ friends, setFriends }}>
      {children}
    </FriendsContext.Provider>
  );
};

export const useFriends = () => useContext(FriendsContext);
