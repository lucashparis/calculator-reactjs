# React Calculator

A basic calculator web app, built to study the official [React documentation](https://react.dev/).

## Features

- Addition, subtraction, multiplication and division.
- Chained operations, evaluated from left to right in the order you type them (no operator precedence).
- Decimal input.
- `AC` to reset the calculator.

## Stack

- React 18
- Create React App (`react-scripts` 5)
- Plain CSS, with CSS Grid for the keypad

## How it works

`Calculator` is a class component that holds all the state: the value on the display, the two operands, the pending operation and which operand is being typed.

`Display` and `Button` are function components driven only by props. `Button` takes a label, a click handler and flags that change its colour or the number of grid columns it spans.

Choosing a second operation, or `=`, computes the pending one with `eval` over the two operands.

What it practises: components and composition, props, state with `setState`, event handling and method binding.

## Folder structure

```
src/
  components/   Button and Display
  main/         Calculator (state and logic)
  index.js      entry point
```

`App.js`, `App.test.js` and `logo.svg` are leftovers from the Create React App template and are not used by the calculator.

## Running locally

You need Node.js and npm. Tested with Node.js 24.

```bash
npm ci
npm start
```

The app runs at http://localhost:3000. It needs no environment variables.

## Checks

```bash
npm test
npm run build
```

The only test covers the template's `App.js`; the calculator itself has no tests.

## Known issues

- Pressing `.` right after a result, or after chaining a second operation, throws an error.
- Typing a digit after `=` appends it to the result instead of starting a new number.
- Dividing by zero shows `Infinity`.

## License

[MIT](LICENSE).

The React logo files in `src/` and `public/` come from the Create React App template and are not covered by this license. This project is not affiliated with Meta or the React team.
