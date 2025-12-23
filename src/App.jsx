// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import Friends from "./Pages/Friends";
// import ExpensePage from "./Pages/ExpensePage";
// import Groups from "./Pages/Groups";
// import GroupDetails from "./Pages/GroupDetails";
// import { ExpenseProvider } from "./context/ExpenseContext";

// export default function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-100">
//         <Navbar />

//         <div className="flex">
//           <Sidebar />

//           <div className="flex">

//             {/* Sidebar */}
            
//             <div className="w-64 bg-gray-100 h-screen p-4">
//               <h1 className="text-2xl font-bold mb-6">Splitwise</h1>
//             </div>
//             <main className="flex-1 p-6">
//               <div className="flex-1"></div>
//               <Routes>
//                 <Route path="/" element={<ExpensePage />} />
//                 <Route path="/friends" element={<Friends />} />
//                 <Route path="/expenses" element={<ExpensePage />} />
//                 <Route path="/groups" element={<Groups />} />
//                 <Route path="/group/:id" element={<GroupDetails />} />

//                 {/* <Route path="*" element={<ExpensePage />} /> */}

//                 <ExpenseProvider>
//                   <Router>
//                    <Layout />

//                   </Router>
//                 </ExpenseProvider>
//               </Routes>
//             </main>
//           </div>
//         </div>
//       </div>
//     </Router>
//   );
// }
  

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Friends from "./Pages/Friends";
import ExpensePage from "./Pages/ExpensePage";
import Groups from "./Pages/Groups";
import GroupDetails from "./Pages/GroupDetails";

import { ExpenseProvider } from "./context/ExpenseContext";

export default function App() {
  return (
    <ExpenseProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          {/* Navbar */}
          <Navbar />

          <div className="flex">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 p-6">
              <Routes>
                <Route path="/" element={<ExpensePage />} />
                <Route path="/expenses" element={<ExpensePage />} />
                <Route path="/friends" element={<Friends />} />
                <Route path="/groups" element={<Groups />} />
                <Route path="/group/:id" element={<GroupDetails />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </ExpenseProvider>
  );
}
