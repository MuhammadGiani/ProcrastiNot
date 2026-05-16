import uuid from 'uuid';
import moment from 'moment';

class Todo {
  constructor(todo) {
    this.id = uuid.v1();
    this.text = todo.text;
    // 👇 Generates a clean timestamp like "May 10th, 5:37 pm"
    this.time = moment().format('MMM Do, h:mm a'); 
    this.type = 'active';
    this.completed = false;
  }

  getId = () => {
     return this.id;
  }

  getText = () => {
     return this.text;
  }

  setText = (text) => this.text = text;

  getType = () => {
    return this.type;
  }

  setType = (type) => this.type = type;

  isCompleted = () => {
    return this.completed;
  }

  setCompleted = (completed) => this.completed = completed;
}

export default Todo;