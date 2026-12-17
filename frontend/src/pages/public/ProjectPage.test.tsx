import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { homeFixture, projectFixture } from '../../test/fixtures'
import { mockApi } from '../../test/http'
import { renderApp } from '../../test/render'

describe('project page', () => {
  it('renders only the sections and links that exist', async () => {
    mockApi({
      'GET /home': { data: homeFixture() },
      'GET /projects/sisaep-upm': { data: { ...projectFixture, demo_url: 'https://example.com' } },
    })

    renderApp('/projectos/sisaep-upm')

    expect(await screen.findByRole('heading', { level: 1, name: 'SISAEP-UPM' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Sobre o projecto' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /O problema|A solução|Resultados/ })).not.toBeInTheDocument()
    // Sem imagens não há carrossel; sem outro projecto publicado não há "próximo".
    expect(screen.queryByRole('region', { name: 'Imagens' })).not.toBeInTheDocument()
    expect(screen.queryByText('Próximo projecto')).not.toBeInTheDocument()
    expect(screen.getByText('Submissão')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver online/ })).toHaveAttribute('href', 'https://example.com')
    expect(screen.queryByRole('link', { name: /Código/ })).not.toBeInTheDocument()
    // Estado honesto: em construção, nunca "Concluído".
    expect(screen.getAllByText('Em construção').length).toBeGreaterThan(0)
    expect(screen.queryByText('Concluído')).not.toBeInTheDocument()

    expect(document.title).toBe('SISAEP-UPM | Ashley Malate')
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'http://localhost:3000/projectos/sisaep-upm',
    )
  })

  it('shows six features, stacked images that enlarge and the next project', async () => {
    const image = (url: string) => ({ url, alt: null, width: 1600, height: 900, variants: [] })
    mockApi({
      'GET /home': { data: homeFixture() },
      'GET /projects': {
        data: [
          { ...projectFixture, slug: 'confylar', title: 'ConfyLar: imobiliária' },
          { ...projectFixture, slug: 'sisaep-upm' },
        ],
      },
      'GET /projects/sisaep-upm': {
        data: {
          ...projectFixture,
          features: ['Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete'],
          cover: image('/capa.webp'),
          gallery: [
            { media: image('/capa.webp'), caption: 'Entrada' },
            { media: image('/lista.webp'), caption: 'Lista' },
          ],
        },
      },
    })

    renderApp('/projectos/sisaep-upm')

    expect(await screen.findByText('Seis')).toBeInTheDocument()
    expect(screen.queryByText('Sete')).not.toBeInTheDocument()
    // A capa fica na abertura e só aparece uma vez; as outras empilham-se a seguir.
    expect(within(screen.getByRole('region', { name: 'Imagens' })).getAllByRole('img')).toHaveLength(1)

    const cover = screen.getByRole('button', { name: 'Ampliar imagem: SISAEP-UPM' })
    await userEvent.click(cover)
    const dialog = within(screen.getByRole('dialog', { name: 'Imagens' }))
    expect(dialog.getByRole('img', { name: 'Entrada' })).toBeInTheDocument()
    await userEvent.click(dialog.getByRole('button', { name: 'Imagem seguinte' }))
    expect(dialog.getByRole('img', { name: 'Lista' })).toBeInTheDocument()
    await userEvent.click(dialog.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    // Do último projecto volta-se ao primeiro.
    expect(await screen.findByRole('link', { name: /Próximo projecto\s*ConfyLar/ })).toHaveAttribute(
      'href',
      '/projectos/confylar',
    )
  })

  it('shows a not-found page for drafts or unknown slugs', async () => {
    mockApi({ 'GET /home': { data: homeFixture() } })

    renderApp('/projectos/rascunho')

    expect(await screen.findByRole('heading', { level: 1, name: 'Projecto não encontrado' })).toBeInTheDocument()
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
  })

  it('uses the English path and content language under /en', async () => {
    const api = mockApi({
      'GET /home': { data: homeFixture() },
      'GET /projects/sisaep-upm': { data: projectFixture },
    })

    renderApp('/en/projects/sisaep-upm')

    expect(await screen.findByRole('heading', { name: 'About the project' })).toBeInTheDocument()
    expect(api.mock.calls.some(([url]) => String(url) === '/api/v1/projects/sisaep-upm?lang=en')).toBe(true)
    expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/en/projects')
  })
})
