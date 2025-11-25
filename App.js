const heading = React.createElement("div", { id: "parent" }, [
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "I am child1 heading"),
        React.createElement("h2", {}, "I am child1 semibold heading")
    ]),
    React.createElement("div", { id: "child2" }, [
        React.createElement("h1", {}, "I am child 2 heading"),
        React.createElement("h2", {}, "I am child2 semibold heading")
    ])
]);

console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("header"))
root.render(heading)