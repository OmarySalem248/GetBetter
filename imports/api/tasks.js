import { Mongo } from 'meteor/mongo';
import { Meteor } from 'meteor/meteor';

export const TasksCollection = new Mongo.Collection('tasks');

Meteor.methods({
  'tasks.insert'(text) {
    return TasksCollection.insertAsync({
      text,
      createdAt: new Date(),
    });
  },
  'tasks.remove'(taskId) {
    return TasksCollection.remove(taskId);
  },
});
