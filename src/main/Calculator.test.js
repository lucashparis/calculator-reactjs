import { render, screen, fireEvent } from '@testing-library/react';
import Calculator from './Calculator';

const press = (keys) => {
    const { container } = render(<Calculator />);
    keys.split(' ').forEach((key) => fireEvent.click(screen.getByRole('button', { name: key })));
    return container.querySelector('.display').textContent;
};

beforeEach(() => jest.spyOn(console, 'log').mockImplementation(() => {}));

test.each([
    ['1 + 2 = .', '0.'],
    ['1 + 2 = . 5', '0.5'],
    ['1 . 5 + 1 = . 5', '0.5'],
    ['1 + 2 + .', '0.'],
    ['1 . 5 + . 5 =', '2'],
    ['1 + 2 = . + 1 =', '1'],
])('decimal point starts a new number: %s shows %s', (keys, expected) => {
    expect(press(keys)).toBe(expected);
});

test.each([
    ['1 + 2 = 4', '4'],
    ['1 + 2 = 4 + 1 =', '5'],
])('digit after a result starts a new number: %s shows %s', (keys, expected) => {
    expect(press(keys)).toBe(expected);
});

test.each([
    ['1 + 2 =', '3'],
    ['1 + 2 = + 4 =', '7'],
    ['1 + 2 + 3 =', '6'],
    ['1 . 5 + 2 =', '3.5'],
    ['1 . . 5', '1.5'],
])('keeps working: %s shows %s', (keys, expected) => {
    expect(press(keys)).toBe(expected);
});

test.each([
    ['1 + 2 = = 4 + 1 =', '5'],
    ['1 + 2 = = + 4 =', '7'],
    ['= 4 + 1 =', '5'],
    ['5 = + 2 =', '7'],
    ['5 = 3', '3'],
])('equals with no pending operation changes nothing: %s shows %s', (keys, expected) => {
    expect(press(keys)).toBe(expected);
});
