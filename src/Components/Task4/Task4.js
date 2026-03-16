import './Task4.css';
import React from 'react';

export function Task4(props) {
  const [text, setText] = React.useState('dark')
  const [theme, setTheme] = React.useState('light')

  function Click() {
    const value = (text == 'dark' ? 'light' : 'dark')
    const them = (theme == 'dark' ? 'light' : 'dark')
    setText(value)
    setTheme(them)
  }
  return <div className={theme}>
    <button onClick={Click}><img src={theme == 'dark' ? 'moon.jpg' : 'sun.jpg'}  width="30"
    height="30"/></button>
    <p>{props.text}</p>
  </div>
}

export default Task4;
