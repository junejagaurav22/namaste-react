//Creating an Element using React provided by react.development.js
/**
 * First parameter is the elemnt to be created
 * Second Parameter are the attributes to be attached to the element created
 * Inner HTML of the element created
 */
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "Hello World From React"
);

//It is just the React Object not the h1 element
console.log(heading);

//Creating an Root element from React DOM from Where React can manipulate DOM
const rootElement = ReactDOM.createRoot(document.getElementById("root"));
//Rendering the created element in DOM
rootElement.render(heading);

/**
 * Usuall HTML Structure We have
 * <div id="parent">
 *      <div id="child">
 *          <h1></h1>
 *          <h2></h2> // Sibling childs can be passed as an array
 *       </div>
 * </div>
 *
 * All The messed up structure make the react meahh.
 * To Correct it JSX was introduced to make the life easier not difficult what pure react
 * was doing
 *
 */

const nestedElement = React.createElement(
  "div",
  { id: "parent" },

  //CHILDRENS
  [
    React.createElement(
      "div",
      { id: "child" },
      //CHILDREN
      [
        React.createElement("h1", {}, "I am an H1 Tag"),
        React.createElement("h2", {}, "I am an h2 Tag"),
      ]
    ),
    React.createElement(
      "div",
      { id: "child2" },
      //CHILDREN
      [
        React.createElement("h1", {}, "I am an H1 Tag"),
        React.createElement("h2", {}, "I am an h2 Tag"),
      ]
    ),
  ]
);
console.log(nestedElement);
rootElement.render(nestedElement);
