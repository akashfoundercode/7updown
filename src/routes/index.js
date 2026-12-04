import React, { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
const h = React.createElement
const Game = lazy(() => import('@/pages/Game'))
const History = lazy(() => import('@/pages/History'))
const Rules = lazy(() => import('@/pages/Rules'))
const Settings = lazy(() => import('@/pages/Settings'))

export const router = createBrowserRouter([
  { path: '/', element: h(MainLayout), children: [
    { index: true, element: h(Game) },
    { path: 'history', element: h(History) },
    { path: 'rules', element: h(Rules) },
    { path: 'settings', element: h(Settings) },
  ] },
])
