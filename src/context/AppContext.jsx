import { createContext, useContext, useEffect, useReducer } from "react"
import { fetchHoldings, fetchCapitalGains } from "../data/mockApi"

const AppContext = createContext()

const initialState = {
    holdings: [],
    capitalGains: null,
    selectedHoldings: new Set(),
    loading: true,
    error: null,
    showAll: false
}

function reducer(state, action) {
    switch (action.type) {
        case "SET_DATA":
            return {
                ...state,
                holdings: action.holdings,
                capitalGains: action.capitalGains,
                loading: false
            }
        case "SET_ERROR":
            return { ...state, error: action.error, loading: false }

        case "TOGGLE_HOLDING": {
            const updated = new Set(state.selectedHoldings)
            if (updated.has(action.id)) {
                updated.delete(action.id)
            } else {
                updated.add(action.id)
            }
            return { ...state, selectedHoldings: updated }
        }

        case "SELECT_ALL": {
            const allIds = state.holdings.map((_, i) => i)
            return { ...state, selectedHoldings: new Set(allIds) }
        }

        case "DESELECT_ALL":
            return { ...state, selectedHoldings: new Set() }

        case "TOGGLE_SHOW_ALL":
            return { ...state, showAll: !state.showAll }

        default:
            return state
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState)

    useEffect(() => {
        Promise.all([fetchHoldings(), fetchCapitalGains()])
            .then(([holdings, capitalGains]) => {
                dispatch({ type: "SET_DATA", holdings, capitalGains })
            })
            .catch((err) => {
                dispatch({ type: "SET_ERROR", error: err.message })
            })
    }, [])

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    )
}

export function useApp() {
    return useContext(AppContext)
}