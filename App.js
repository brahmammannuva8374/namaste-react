// {} - for attributes
import React from "react";
import ReactDOM from "react-dom/client";
const parent = React.createElement("div",{id: "parent"},
    [React.createElement("div", {id: "child1", key:"child1"},
        [React.createElement("h1", {key:"child-h1"}, "Hello Namaste Javascript"),
            React.createElement("h2", {key:"child-h2"}, "Hello Namaste Javascript1"),
        ]
    ),
React.createElement("div", {id: "child2", key: "child2"},
        [React.createElement("h1", {key:"child2-h1"}, "Hello Namaste Javascript"),
            React.createElement("h2", {key:"child2-h2"}, "Hello Namaste Javascript11"),
        ]
    )]
)
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent)