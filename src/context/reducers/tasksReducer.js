import { ACTIONS } from '../actions.js';

export function tasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TASKS:
      return action.payload;

    case ACTIONS.ADD_TASK:
      return [action.payload, ...state];

    case ACTIONS.UPDATE_TASK:
      return state.map((task) => (task.id === action.payload.id ? { ...task, ...action.payload } : task));

    case ACTIONS.DELETE_TASK:
      return state.filter((task) => task.id !== action.payload);

    case ACTIONS.REORDER_TASKS: {
      const { taskId, newOrder } = action.payload;
      return state.map((task) => (task.id === taskId ? { ...task, sort_order: newOrder } : task));
    }

    default:
      return state;
  }
}

export function subtasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_SUBTASKS:
      return action.payload;

    case ACTIONS.ADD_SUBTASK:
      return [...state, action.payload];

    case ACTIONS.UPDATE_SUBTASK:
      return state.map((sub) => (sub.id === action.payload.id ? { ...sub, ...action.payload } : sub));

    case ACTIONS.DELETE_SUBTASK:
      return state.filter((sub) => sub.id !== action.payload);

    default:
      return state;
  }
}
