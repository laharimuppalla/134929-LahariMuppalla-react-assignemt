import React, { Component } from 'react'
import Task1 from './Task1/Task1'
import Task2 from './Task2/Task2'
import Task4 from './Task4/Task4'
import Parent from './Task3/Parent'

export default class 
 extends Component {
  render() {
    return (
      <div>
        <h3> Task - 1 </h3>
         <Task1></Task1>
         <h3> Task -2</h3>
         <Task2></Task2>
          <h3>Task - 3</h3>
          <Parent></Parent>
         <h3>Task - 4</h3>
         <Task4></Task4>
      </div>
    )
  }
}
