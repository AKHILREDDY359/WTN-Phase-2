import { Component } from 'react'

class LifecycleClass extends Component {
  constructor(props) {
    super(props)
    this.state = { count: 0 }
  }

  componentDidMount() {
    console.log('Class: componentDidMount() called')
  }

  componentDidUpdate() {
    console.log('Class: componentDidUpdate() called — count =', this.state.count)
  }

  componentWillUnmount() {
    console.log('Class: componentWillUnmount() called')
  }

  render() {
    return (
      <div className="sub-box">
        <h3>Exercise 3: Class Lifecycle</h3>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Update Count
        </button>
      </div>
    )
  }
}

export default LifecycleClass
