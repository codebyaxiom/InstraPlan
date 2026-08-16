import { ACTIONS } from '../actions.js';

export function scheduleReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_SCHEDULE:
      return action.payload;

    case ACTIONS.ADD_SCHEDULE:
      return [...state, action.payload];

    case ACTIONS.UPDATE_SCHEDULE:
      return state.map((item) => (item.id === action.payload.id ? { ...item, ...action.payload } : item));

    case ACTIONS.DELETE_SCHEDULE:
      return state.filter((item) => item.id !== action.payload);

    default:
      return state;
  }
}
