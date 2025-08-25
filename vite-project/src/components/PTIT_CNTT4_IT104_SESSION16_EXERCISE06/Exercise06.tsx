import React, { Component } from 'react'

type Color = {
  isDark: boolean
}

export default class Exercise06 extends Component<object, Color> {
  constructor(props: object) {
    super(props)
    this.state = {
      isDark: false
    }
  }

  handleChange = () => {
    this.setState(prevState => ({
      isDark: !prevState.isDark
    }))
  }

  render() {
    const { isDark } = this.state
    return (
      <div className={isDark ? 'light-theme' : 'dark-theme'}>
        <button onClick={this.handleChange}>
          Bấm
        </button>
        <p>Đang ở chế độ: {isDark ? "Sáng" : "Tối"}</p>
      </div>
    )
  }
}
