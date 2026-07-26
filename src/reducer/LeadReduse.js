export const leadInitialState = {
  leads: [],
  selectedLead: null,
  loading: false,
  error: null,
};

export const leadActions = {
  START_LOADING: "START_LOADING",
  SET_ERROR: "SET_ERROR",
  CLEAR_ERROR: "CLEAR_ERROR",
  SET_LEADS: "SET_LEADS",
  SET_SELECTED_LEAD: "SET_SELECTED_LEAD",
  ADD_LEAD: "ADD_LEAD",
  UPDATE_LEAD: "UPDATE_LEAD",
  DELETE_LEAD: "DELETE_LEAD",
};

const getLeadId = (lead) => lead?._id || lead?.id;

const leadReducer = (state, action) => {
  switch (action.type) {
    case leadActions.START_LOADING:
      return { ...state, loading: true, error: null };

    case leadActions.SET_ERROR:
      return { ...state, loading: false, error: action.payload };

    case leadActions.CLEAR_ERROR:
      return { ...state, error: null };

    case leadActions.SET_LEADS:
      return {
        ...state,
        leads: action.payload,
        loading: false,
        error: null,
      };

    case leadActions.SET_SELECTED_LEAD:
      return {
        ...state,
        selectedLead: action.payload,
        loading: false,
        error: null,
      };

    case leadActions.ADD_LEAD:
      return {
        ...state,
        leads: [action.payload, ...state.leads],
        loading: false,
        error: null,
      };

    case leadActions.UPDATE_LEAD:
      return {
        ...state,
        leads: state.leads.map((lead) =>
          getLeadId(lead) === getLeadId(action.payload) ? action.payload : lead,
        ),
        selectedLead:
          getLeadId(state.selectedLead) === getLeadId(action.payload)
            ? action.payload
            : state.selectedLead,
        loading: false,
        error: null,
      };

    case leadActions.DELETE_LEAD:
      return {
        ...state,
        leads: state.leads.filter((lead) => getLeadId(lead) !== action.payload),
        selectedLead:
          getLeadId(state.selectedLead) === action.payload
            ? null
            : state.selectedLead,
        loading: false,
        error: null,
      };

    default:
      return state;
  }
};

export default leadReducer;
