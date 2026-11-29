import { flush } from 'solid-js'
import { expect, it, vi } from 'vitest'
import { store } from '../../../../web/src/sdk/client.ts'

it('reads no settings when another extension imports dictation while it is off', async () => {
  const watchRead = vi.spyOn(store, 'watchRead')
  await import('../../ui.solid.tsx')
  flush()
  expect(watchRead.mock.calls.map(([spec]) => `${spec.extension}/${spec.action}`)).not.toContain(
    'dictation/settings',
  )
})
