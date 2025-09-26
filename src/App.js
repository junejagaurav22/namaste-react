import React from "react";
import ReactDOM from "react-dom/client";
import Body from "./components/Body";
import Header from "./components/Header";

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body></Body>
    </div>
  );
};

//Creating an Root element from React DOM from Where React can manipulate DOM
const rootElement = ReactDOM.createRoot(document.getElementById("root"));
//Rendering the created element in DOM
rootElement.render(<AppLayout />);
