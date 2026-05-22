import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      count2: 1,
    };
    console.log("child constructor");
  }
  async componentDidMount() {
    console.log("child did mount called");
    const data = await fetch("https://api.github.com/user/WithRitika");
    const json = await data.json();
  }

  componentDidUpdate(){
    console.log("Component state set");
  }

  componentWillUnmount(){
    console.log("component removed from html");
  }

  render() {
    console.log("child render");
    const { name, location, contact } = this.props;
    const { count, count2 } = this.state;
    return (
      <div className="user-card">
        <h1>Count:{count}</h1>
        <h1>Count2:{count2}</h1>
        <button
          onClick={() => {
            this.setState({
              count: this.state.count + 1,
              count2: this.state.count2 + 1,
            });
          }}
        >
          Increase count
        </button>
        <h2>Name:{name}</h2>
        <h2>Location: {location}</h2>
        <h3>Contact: {contact}</h3>
      </div>
    );
  }
}

export default UserClass;
