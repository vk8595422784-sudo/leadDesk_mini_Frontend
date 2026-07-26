import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from "react";
import api from "../api/api";
import leadReducer, {
  leadActions,
  leadInitialState,
} from "../reducer/LeadReduse";

export const LeadContext = createContext(null);

const getResponseData = (response) => response?.data?.data ?? response?.data;
const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const LeadProvider = ({ children }) => {
  const [state, dispatch] = useReducer(leadReducer, leadInitialState);

  const fetchLeads = useCallback(async () => {
    dispatch({ type: leadActions.START_LOADING });

    try {
      const response = await api.get("/leads");
      const leads = getResponseData(response);
      dispatch({
        type: leadActions.SET_LEADS,
        payload: Array.isArray(leads) ? leads : [],
      });
      return leads;
    } catch (error) {
      dispatch({
        type: leadActions.SET_ERROR,
        payload: getErrorMessage(error, "Failed to fetch leads"),
      });
      throw error;
    }
  }, []);

  const fetchLead = useCallback(async (id) => {
    dispatch({ type: leadActions.START_LOADING });

    try {
      const response = await api.get(`/leads/${id}`);
      const lead = getResponseData(response);
      dispatch({ type: leadActions.SET_SELECTED_LEAD, payload: lead });
      return lead;
    } catch (error) {
      dispatch({
        type: leadActions.SET_ERROR,
        payload: getErrorMessage(error, "Failed to fetch lead"),
      });
      throw error;
    }
  }, []);

  const createLead = useCallback(async (leadData) => {
    dispatch({ type: leadActions.START_LOADING });

    try {
      const response = await api.post(" /leads", leadData);
      const lead = getResponseData(response);
      dispatch({ type: leadActions.ADD_LEAD, payload: lead });
      return lead;
    } catch (error) {
      dispatch({
        type: leadActions.SET_ERROR,
        payload: getErrorMessage(error, "Failed to create lead"),
      });
      throw error;
    }
  }, []);

  const updateLead = useCallback(async (id, updates) => {
    dispatch({ type: leadActions.START_LOADING });

    try {
      const response = await api.patch(`/leads/${id}`, updates);
      const lead = getResponseData(response);
      dispatch({ type: leadActions.UPDATE_LEAD, payload: lead });
      return lead;
    } catch (error) {
      dispatch({
        type: leadActions.SET_ERROR,
        payload: getErrorMessage(error, "Failed to update lead"),
      });
      throw error;
    }
  }, []);

  const deleteLead = useCallback(async (id) => {
    dispatch({ type: leadActions.START_LOADING });

    try {
      await api.delete(`/leads/${id}`);
      dispatch({ type: leadActions.DELETE_LEAD, payload: id });
    } catch (error) {
      dispatch({
        type: leadActions.SET_ERROR,
        payload: getErrorMessage(error, "Failed to delete lead"),
      });
      throw error;
    }
  }, []);

  const selectLead = useCallback((lead) => {
    dispatch({ type: leadActions.SET_SELECTED_LEAD, payload: lead });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: leadActions.CLEAR_ERROR });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      clearError,
      createLead,
      deleteLead,
      dispatch,
      fetchLead,
      fetchLeads,
      selectLead,
      updateLead,
    }),
    [
      state,
      clearError,
      createLead,
      deleteLead,
      fetchLead,
      fetchLeads,
      selectLead,
      updateLead,
    ],
  );

  return <LeadContext.Provider value={value}>{children}</LeadContext.Provider>;
};

export const useLeads = () => {
  const context = useContext(LeadContext);

  if (!context) {
    throw new Error("useLeads must be used within a LeadProvider");
  }

  return context;
};
