import { useCallback, useEffect, useMemo, useReducer } from "react";
import { AppStateContext } from "./appStateContext.js";
import {
  CATEGORIES,
  loadStoredTransactions,
  persistTransactions,
  seedTransactions,
} from "../data/mockTransactions";

const initialTransactions =
  loadStoredTransactions() ?? structuredClone(seedTransactions);

const THEME_KEY = "finance-dashboard-theme";

function readStoredTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") return t;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: light)").matches
    ) {
      return "light";
    }
  } catch {
    /* ignore */
  }
  return "dark";
}

function readInitialSidebarOpen() {
  if (typeof window === "undefined") return true;
  return window.innerWidth > 900;
}

const initialState = {
  role: "viewer",
  activeRoute: "dashboard",
  theme: readStoredTheme(),
  transactions: initialTransactions,
  filters: {
    category: "all",
    type: "all",
    search: "",
    sortBy: "date",
    sortDesc: true,
  },
  sidebarOpen: readInitialSidebarOpen(),
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_ROUTE":
      return { ...state, activeRoute: action.payload };
    case "SET_THEME":
      return { ...state, theme: action.payload };
    case "TOGGLE_SIDEBAR":
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case "CLOSE_SIDEBAR":
      return { ...state, sidebarOpen: false };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "ADD_TRANSACTION": {
      const next = [action.payload, ...state.transactions];
      persistTransactions(next);
      return { ...state, transactions: next };
    }
    case "UPDATE_TRANSACTION": {
      const next = state.transactions.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t,
      );
      persistTransactions(next);
      return { ...state, transactions: next };
    }
    case "DELETE_TRANSACTION": {
      const next = state.transactions.filter((t) => t.id !== action.payload);
      persistTransactions(next);
      return { ...state, transactions: next };
    }
    case "RESET_DATA": {
      const next = structuredClone(seedTransactions);
      persistTransactions(next);
      return { ...state, transactions: next };
    }
    default:
      return state;
  }
}

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {
      /* ignore */
    }
  }, [state.theme]);

  const setRole = useCallback((role) => {
    dispatch({ type: "SET_ROLE", payload: role });
  }, []);

  const setRoute = useCallback((route) => {
    dispatch({ type: "SET_ROUTE", payload: route });
    if (typeof window !== "undefined" && window.innerWidth <= 900) {
      dispatch({ type: "CLOSE_SIDEBAR" });
    }
  }, []);

  const setTheme = useCallback((theme) => {
    if (theme === "light" || theme === "dark") {
      dispatch({ type: "SET_THEME", payload: theme });
    }
  }, []);

  const toggleTheme = useCallback(() => {
    dispatch({
      type: "SET_THEME",
      payload: state.theme === "dark" ? "light" : "dark",
    });
  }, [state.theme]);

  const toggleSidebar = useCallback(() => {
    dispatch({ type: "TOGGLE_SIDEBAR" });
  }, []);

  const closeSidebar = useCallback(() => {
    dispatch({ type: "CLOSE_SIDEBAR" });
  }, []);

  const setFilters = useCallback((patch) => {
    dispatch({ type: "SET_FILTERS", payload: patch });
  }, []);

  const addTransaction = useCallback((tx) => {
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `tx-${Date.now()}`;
    dispatch({
      type: "ADD_TRANSACTION",
      payload: { ...tx, id },
    });
  }, []);

  const updateTransaction = useCallback((tx) => {
    dispatch({ type: "UPDATE_TRANSACTION", payload: tx });
  }, []);

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  }, []);

  const resetToSeed = useCallback(() => {
    dispatch({ type: "RESET_DATA" });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      categories: CATEGORIES,
      setRole,
      setRoute,
      setTheme,
      toggleTheme,
      toggleSidebar,
      closeSidebar,
      setFilters,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetToSeed,
    }),
    [
      state,
      setRole,
      setRoute,
      setTheme,
      toggleTheme,
      toggleSidebar,
      closeSidebar,
      setFilters,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetToSeed,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}
