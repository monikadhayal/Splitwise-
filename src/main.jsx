import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FriendsProvider } from "./context/FriendsContext";
import { GroupsProvider } from "./context/GroupsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FriendsProvider>
      <GroupsProvider>
        <App />
      </GroupsProvider>
    </FriendsProvider>
  </StrictMode>
);


