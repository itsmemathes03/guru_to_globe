import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/Card'
import { Skeleton, ProfileSkeleton, ListSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge, ResourceTypeTag } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { SignatureCheckmark, SignatureCircle, SignatureStarburst, SignatureUnderline } from '@/components/ui/SignatureMark'
import { describe, it, expect, vi } from 'vitest'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeDefined()
  })

  it('applies variant classes', () => {
    const { container } = render(<Button variant="secondary">Secondary</Button>)
    expect(container.firstChild).toHaveClass('border')
  })

  it('shows loading state', () => {
    const { container } = render(<Button loading>Loading</Button>)
    expect(container.querySelector('svg')).toBeDefined()
  })

  it('calls onClick when clicked', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Disabled</Button>)
    expect(screen.getByText('Disabled')).toBeDisabled()
  })
})

describe('Input', () => {
  it('renders with label', () => {
    render(<Input id="name" label="Full Name" />)
    expect(screen.getByLabelText('Full Name')).toBeDefined()
  })

  it('shows error message', () => {
    render(<Input id="name" label="Name" error="Required" />)
    expect(screen.getByText('Required')).toBeDefined()
  })

  it('handles value changes', () => {
    const onChange = vi.fn()
    render(<Input id="name" label="Name" onChange={onChange} />)
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Jane' } })
    expect(onChange).toHaveBeenCalled()
  })
})

describe('Select', () => {
  const options = [
    { value: 'a', label: 'Option A' },
    { value: 'b', label: 'Option B' },
  ]

  it('renders all options', () => {
    render(<Select id="test" label="Test" options={options} />)
    expect(screen.getByText('Option A')).toBeDefined()
    expect(screen.getByText('Option B')).toBeDefined()
  })
})

describe('Card', () => {
  it('renders header, content, and footer', () => {
    render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardContent>Content</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    )
    expect(screen.getByText('Header')).toBeDefined()
    expect(screen.getByText('Content')).toBeDefined()
    expect(screen.getByText('Footer')).toBeDefined()
  })
})

describe('Skeleton', () => {
  it('renders with custom className', () => {
    const { container } = render(<Skeleton className="h-8 w-64" />)
    expect(container.firstChild).toHaveClass('h-8')
    expect(container.firstChild).toHaveClass('w-64')
  })
})

describe('ProfileSkeleton', () => {
  it('renders without crashing', () => {
    const { container } = render(<ProfileSkeleton />)
    expect(container.firstChild).toBeDefined()
  })
})

describe('ListSkeleton', () => {
  it('renders with default count', () => {
    const { container } = render(<ListSkeleton />)
    expect(container.firstChild).toBeDefined()
  })

  it('renders with custom count', () => {
    const { container } = render(<ListSkeleton count={5} />)
    expect(container.firstChild).toBeDefined()
  })
})

describe('EmptyState', () => {
  it('renders title and message', () => {
    render(<EmptyState title="No items" message="Nothing to display." />)
    expect(screen.getByText('No items')).toBeDefined()
    expect(screen.getByText('Nothing to display.')).toBeDefined()
  })

  it('renders action node', () => {
    render(<EmptyState title="Empty" message="No data" action={<button>Add</button>} />)
    expect(screen.getByText('Add')).toBeDefined()
  })
})

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Active</Badge>)
    expect(screen.getByText('Active')).toBeDefined()
  })

  it('applies variant classes', () => {
    const { container } = render(<Badge variant="gold">Done</Badge>)
    expect(container.firstChild).toHaveClass('bg-honor-gold/10')
  })
})

describe('ResourceTypeTag', () => {
  it('renders with correct type text', () => {
    render(<ResourceTypeTag type="ppt" />)
    expect(screen.getByText('ppt')).toBeDefined()
  })

  it('renders with pdf type', () => {
    render(<ResourceTypeTag type="pdf" />)
    expect(screen.getByText('pdf')).toBeDefined()
  })
})

describe('Avatar', () => {
  it('renders initials when no image', () => {
    render(<Avatar name="Jane Okafor" />)
    expect(screen.getByText('JO')).toBeDefined()
  })

  it('renders image when src provided', () => {
    render(<Avatar name="Jane" src="/photo.jpg" />)
    const img = screen.getByAltText('Jane')
    expect(img).toBeDefined()
  })

  it('renders single initial for short name', () => {
    render(<Avatar name="Jane" />)
    expect(screen.getByText('J')).toBeDefined()
  })
})

describe('Modal', () => {
  it('renders when open', () => {
    render(<Modal isOpen onClose={() => {}} title="Test Modal"><p>Content</p></Modal>)
    expect(screen.getByText('Test Modal')).toBeDefined()
    expect(screen.getByText('Content')).toBeDefined()
  })

  it('does not render when closed', () => {
    render(<Modal isOpen={false} onClose={() => {}} title="Hidden"><p>Content</p></Modal>)
    expect(screen.queryByText('Hidden')).toBeNull()
  })

  it('calls onClose when close button clicked', () => {
    const onClose = vi.fn()
    render(<Modal isOpen onClose={onClose} title="Test"><p>Content</p></Modal>)
    const closeButton = screen.getByRole('button')
    fireEvent.click(closeButton)
    expect(onClose).toHaveBeenCalled()
  })
})

describe('Signature marks', () => {
  it('SignatureCheckmark renders', () => {
    const { container } = render(<SignatureCheckmark />)
    expect(container.firstChild).toBeDefined()
  })

  it('SignatureCircle renders', () => {
    const { container } = render(<SignatureCircle />)
    expect(container.firstChild).toBeDefined()
  })

  it('SignatureStarburst renders', () => {
    const { container } = render(<SignatureStarburst />)
    expect(container.firstChild).toBeDefined()
  })

  it('SignatureUnderline renders', () => {
    const { container } = render(<SignatureUnderline />)
    expect(container.firstChild).toBeDefined()
  })
})
