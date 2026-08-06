import React from 'react';

class UserClass extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            count: 0
        }
    }
    render(){
        const {name} = this.props;
        const {count} = this.state;
        return (
            <div className='user-card'>
                <h2>Count: {count}</h2>
                <button onClick={()=>{
                    this.setState({
                        count: this.state.count + 1
                    })
                }}>Increment</button>
                <h3>Name: {name}</h3>
                <h3>Location: Hyderabad</h3>
                <h3>Contact: brahmam@gmail.com</h3>
            </div>
        )
    }
}

export default UserClass;