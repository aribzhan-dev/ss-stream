import { fireEvent, render, screen } from '@testing-library/react'

import { PasswordInput } from './PasswordInput'

describe('PasswordInput', () => {
  it('toggles password visibility', () => {
    render(<PasswordInput placeholder="Пароль" />)
    const input = screen.getByPlaceholderText('Пароль')
    expect(input).toHaveAttribute('type', 'password')

    fireEvent.click(screen.getByRole('button', { name: 'Показать пароль' }))

    expect(input).toHaveAttribute('type', 'text')
  })
})
