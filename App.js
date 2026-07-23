import ReactDOM from 'react-dom/client';

const Title = ({count}) => {
    return (
        <h1>Namaste ReactJS - {count}</h1>
    )
}
const number = 1000;
const HeadingComponent = () => {
    return (
        <div>
            <Title count={number}/>
            {Title({count: number})}
            {number}
            <h1>Namaste ReactJS using JSX </h1>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HeadingComponent/>);