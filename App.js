// {} - for attributes

const parent = React.createElement("div",{id: "parent"},
    [React.createElement("div", {id: "child1"},
        [React.createElement("h1", {}, "Hello Namaste Javascript"),
            React.createElement("h2", {}, "Hello Namaste Javascript1"),
        ]
    ),
React.createElement("div", {id: "child2"},
        [React.createElement("h1", {}, "Hello Namaste Javascript"),
            React.createElement("h2", {}, "Hello Namaste Javascript1"),
        ]
    )]
)
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent)