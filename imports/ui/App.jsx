import React, { useState } from 'react';
import { useTracker } from 'meteor/react-meteor-data';
import { Meteor } from 'meteor/meteor';
import { TasksCollection } from '../api/tasks';

export const App = () => {
  const [text, setText] = useState('');

  const tasks = useTracker(() => {
    Meteor.subscribe('tasks');
    return TasksCollection.find({}, { sort: { createdAt: -1 } }).fetch();
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    Meteor.call('tasks.insert', text);
    setText('');
  };

  const deleteTask = (id) => {
    Meteor.call('tasks.remove', id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1> To-Do List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type a task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.text}
            <button onClick={() => deleteTask(task._id)}></button>
          </li>
        ))}
      </ul>
    </div>
  );
};
