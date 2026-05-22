import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component {
  constructor(props) {
    super(props);
    console.log("parent constructor");
  }

  componentDidMount(){
    console.log("parent did mount called");
  }
  render() {
    console.log('parent render');
    return (
      <div>
        <h1>About Us</h1>
        <h2>This is the learning of React </h2>
        <UserClass
          name={"Ritika Soni"}
          location={"Gurugram"}
          contact={"@ritikasoni"}
        />
        <UserClass
          name={"Abhedhya Sharma"}
          location={"Gurugram"}
          contact={"@abhesharma"}
        />
      </div>
    );
  }
}

export default About;
