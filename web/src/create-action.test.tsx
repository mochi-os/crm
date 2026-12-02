// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
// The "New ..." button names a class as the design spells it: a translation
// sets the casing of its own sentence, and an acronym stays one (#877).
import type { CrmDetails } from '@/types'
import { i18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CrmPageContent } from '@/routes/_authenticated/$crmId/index'

vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@tanstack/react-router')>()),
  useNavigate: () => vi.fn(),
  useRouter: () => ({}),
}))
// The page body is lib/web's; here it shows the label it is handed for a
// class named in capitals.
vi.mock('@mochi/web', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@mochi/web')>()),
  EntityObjectsPage: ({
    labels,
  }: {
    labels: { createAction: (className?: string) => string }
  }) => <p>{labels.createAction('VIP')}</p>,
}))

describe('CrmPageContent', () => {
  it('keeps the class name as the design spells it', () => {
    render(
      <I18nProvider i18n={i18n}>
        <CrmPageContent
          crm={{ crm: { id: 'c1', name: 'Sales' } } as unknown as CrmDetails}
          crmId='c1'
          search={{}}
        />
      </I18nProvider>
    )
    expect(screen.getByText('New VIP')).toBeInTheDocument()
  })
})
