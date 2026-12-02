// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
import type { CrmClass } from '@/types'
import { i18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ClassSheet } from './edit-dialogs'

const classes = [{ id: 'company', name: 'Company' }] as unknown as CrmClass[]

describe('ClassSheet', () => {
  // An empty class goes with every field, option and rule designed for it,
  // on the owner and every subscriber, so the menu item asks first (#876).
  it('asks before it deletes the class', async () => {
    const onDelete = vi.fn()
    render(
      <I18nProvider i18n={i18n}>
        <ClassSheet
          open
          onOpenChange={() => {}}
          classes={classes}
          cls={classes[0]}
          hierarchy={['']}
          fields={[]}
          onDelete={onDelete}
        />
      </I18nProvider>
    )
    fireEvent.pointerDown(
      screen.getByRole('button', { name: 'Open class actions' }),
      { button: 0, ctrlKey: false, pointerType: 'mouse' }
    )
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete class' }))
    expect(onDelete).not.toHaveBeenCalled()
    expect(
      await screen.findByText(
        'Are you sure you want to delete "Company"? This action cannot be undone.'
      )
    ).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})
