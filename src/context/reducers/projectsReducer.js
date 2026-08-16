import { ACTIONS } from '../actions.js';

export function projectsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_PROJECTS:
      return action.payload;

    case ACTIONS.ADD_PROJECT:
      return [action.payload, ...state];

    case ACTIONS.UPDATE_PROJECT:
      return state.map((proj) => (proj.id === action.payload.id ? { ...proj, ...action.payload } : proj));

    case ACTIONS.DELETE_PROJECT:
      return state.filter((proj) => proj.id !== action.payload);

    default:
      return state;
  }
}
