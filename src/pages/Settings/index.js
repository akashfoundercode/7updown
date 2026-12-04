import React, { useState } from 'react'
import { useGameContext } from '@/context/GameContext'
import Input from '@/components/Input'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
const h = React.createElement

export default function Settings() {
  const { name, setName, resetAll } = useGameContext()
  const [open, setOpen] = useState(false)
  return h('div', { className: 'panel max-w-md space-y-4 p-6' },
    h('h2', { className: 'text-2xl font-bold text-yellow-300' }, 'Settings'),
    h(Input, { label: 'Player name', value: name, onChange: setName }),
    h(Button, { title: 'Reset game data', variant: 'danger', onClick: () => setOpen(true) }),
    h(Modal, { open, title: 'Pakka reset?', onClose: () => setOpen(false) },
      h('p', { className: 'mb-4 text-slate-300' }, 'Balance aur history default pe aa jayegi.'),
      h('div', { className: 'flex gap-3' },
        h(Button, { title: 'Haan, reset', variant: 'danger', onClick: () => { resetAll(); setOpen(false) } }),
        h(Button, { title: 'Cancel', variant: 'ghost', onClick: () => setOpen(false) }))))
}
