const div = React.createElement("div",{},[ React.createElement("h1", {id: "child1"}, "Hello World! 1"),React.createElement("h1", {id: "child2"}, "Hello World! 2")]);
const root = ReactDOM.createRoot(document.querySelector(".root"));
root.render(div);


