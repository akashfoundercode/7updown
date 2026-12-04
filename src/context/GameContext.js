import React, { createContext, useContext } from 'react'
import useGame from '@/hooks/useGame'

const GameContext = createContext(null)
export const GameProvider = ({ children }) => React.createElement(GameContext.Provider, { value: useGame() }, children)
export const useGameContext = () => useContext(GameContext)
