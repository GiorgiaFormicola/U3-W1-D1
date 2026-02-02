import { Component } from "react";

class ImageComponent extends Component {
  render() {
    return <img src={this.props.src} alt={this.props.alt} style={{ borderRadius: "2rem", boxShadow: "0px 0px 1.5rem 0px #44334d" }} />;
  }
}

export default ImageComponent;
