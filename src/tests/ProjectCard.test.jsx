import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'

const project = {
  id: 'demo-project',
  title: 'Demo Project',
  tagline: 'A project used only for testing',
  category: 'Frontend',
  year: '2026',
  featured: true,
  cover: 'linear-gradient(135deg, #111 0%, #222 100%)',
  tech: ['React', 'Vite', 'Vitest', 'Testing Library'],
}

function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <ProjectCard
        project={project}
        isBookmarked={false}
        onToggleBookmark={() => {}}
        {...props}
      />
    </MemoryRouter>
  )
}

describe('ProjectCard', () => {
  it('renders the project title, tagline and category', () => {
    renderCard()
    expect(screen.getByText('Demo Project')).toBeInTheDocument()
    expect(screen.getByText('A project used only for testing')).toBeInTheDocument()
    expect(screen.getByText('Frontend')).toBeInTheDocument()
  })

  it('shows a "Featured" badge only when project.featured is true', () => {
    renderCard()
    expect(screen.getByText('Featured')).toBeInTheDocument()

    const { container } = render(
      <MemoryRouter>
        <ProjectCard
          project={{ ...project, featured: false }}
          isBookmarked={false}
          onToggleBookmark={() => {}}
        />
      </MemoryRouter>
    )
    expect(container.querySelector('.badge-featured')).not.toBeInTheDocument()
  })

  it('calls onToggleBookmark with the project id when the bookmark button is clicked', async () => {
    const onToggleBookmark = vi.fn()
    renderCard({ onToggleBookmark })

    const button = screen.getByRole('button', { name: /add bookmark/i })
    await userEvent.click(button)

    expect(onToggleBookmark).toHaveBeenCalledWith('demo-project')
  })
})
