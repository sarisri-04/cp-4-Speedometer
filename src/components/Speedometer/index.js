// Write your code here
import {Component} from 'react'

import './index.css'

class Speedometer extends Component {
  state = {count: 0}

  Accelerate = () => {
    this.setState(prevState => {
      if (prevState.count < 200) {
        return {count: prevState.count + 10}
      }
      return null
    })
  }

  ApplyBrake = () => {
    this.setState(prevState => {
      if (prevState.count > 0) {
        return {count: prevState.count - 10}
      }
      return null
    })
  }

  render() {
    const {count} = this.state
    return (
      <div className="container">
        <h1 className="heading">SPEEDOMETER</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="speedometer"
          className="speedometer_image"
        />
        <h1 className="description">Speed is {count}mph</h1>
        <p className="speedlimit">Min Limit is 0mph, Max Limit is 200mph</p>
        <div>
          <button
            type="button"
            className="buttonAccelerate"
            onClick={this.Accelerate}
          >
            Accelerate
          </button>
          <button
            type="button"
            className="buttonApplyBrake"
            onClick={this.ApplyBrake}
          >
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}
export default Speedometer
