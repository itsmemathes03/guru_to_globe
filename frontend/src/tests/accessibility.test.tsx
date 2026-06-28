import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import { Skeleton, ProfileSkeleton, ListSkeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { LedgerLine } from '@/components/ui/LedgerLine'
import { SignatureCheckmark, SignatureCircle, SignatureStarburst, SignatureUnderline } from '@/components/ui/SignatureMark'

expect.extend(toHaveNoViolations)

describe('UI component accessibility', () => {
  it('Button has no violations', async () => {
    const { container } = render(<Button>Click me</Button>)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Button with loading state has no violations', async () => {
    const { container } = render(<Button loading>Loading</Button>)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Input has no violations', async () => {
    const { container } = render(<Input id="test" label="Test Input" />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Textarea has no violations', async () => {
    const { container } = render(<Textarea id="test" label="Test Textarea" />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Select has no violations', async () => {
    const { container } = render(
      <Select
        id="test-select"
        label="Test Select"
        options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]}
      />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Card has no violations', async () => {
    const { container } = render(
      <Card>
        <CardHeader>Header</CardHeader>
        <CardContent>Content</CardContent>
      </Card>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Skeleton has no violations', async () => {
    const { container } = render(<Skeleton />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('ProfileSkeleton has no violations', async () => {
    const { container } = render(<ProfileSkeleton />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('ListSkeleton has no violations', async () => {
    const { container } = render(<ListSkeleton />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('EmptyState has no violations', async () => {
    const { container } = render(
      <EmptyState title="Nothing here" message="No items to display." />
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Badge has no violations', async () => {
    const { container } = render(<Badge>Active</Badge>)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('Avatar has no violations', async () => {
    const { container } = render(<Avatar name="Jane Okafor" />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('LedgerLine has no violations', async () => {
    const { container } = render(<LedgerLine label="Section Title" />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('SignatureCheckmark has no violations', async () => {
    const { container } = render(<SignatureCheckmark />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('SignatureCircle has no violations', async () => {
    const { container } = render(<SignatureCircle />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('SignatureStarburst has no violations', async () => {
    const { container } = render(<SignatureStarburst />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('SignatureUnderline has no violations', async () => {
    const { container } = render(<SignatureUnderline />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
