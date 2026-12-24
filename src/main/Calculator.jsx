import { Component } from 'react'
import Display from '../components/Display'
import Button from '../components/Button'
import './Calculator.css'

const initialState = {
    displayValue: '0',
    clearDisplay: false,
    operation: null,
    values: [0, 0],
    current: 0
}

export default class Calculator extends Component{

    state = { ...initialState };

    constructor(props){
        super(props);
        this.clearMemory = this.clearMemory.bind(this);
        this.setOperation = this.setOperation.bind(this);
        this.addDigit = this.addDigit.bind(this);
    }

    clearMemory(){
        this.setState({ ...initialState });
    }

    setOperation(operation){
        if (operation === '=' && this.state.current === 0) {
            this.setState({ clearDisplay: true });
            return;
        }

        if (this.state.current === 0) {
            this.setState({ operation, current:1, clearDisplay: true });
        } else {
            const equals = operation === '=';
            const currentOperation = this.state.operation;

            const values = [...this.state.values];
            try {
                values[0] = eval(`${values[0]} ${currentOperation} ${values[1]}`);
                
            } catch (e) {
                values[0] = this.state.values[0]
            }
            values[1] = 0

            this.setState({displayValue: String(values[0]),
                operation: equals ? null : operation,
                current: equals ? 0 : 1,
                clearDisplay: true,
                values    
            })
        }
    }

    addDigit(n){
        if (n === '.' && !this.state.clearDisplay && this.state.displayValue.includes('.')) {
            return;
        }

        const clearDisplay = this.state.displayValue === '0' || this.state.clearDisplay;
        const currentValue = clearDisplay ? '' : this.state.displayValue;
        const digit = currentValue === '' && n === '.' ? '0.' : n;
        const displayValue = currentValue + digit;
        this.setState({displayValue, clearDisplay: false});

        const i = this.state.current;
        const newValue = parseFloat(displayValue);
        const values = [...this.state.values]
        values[i] = newValue;
        this.setState({ values });
        console.log('values:', values);
    }

    render(){
        return(
            <div className='calculator'>
                <Display value={this.state.displayValue}></Display>
                <Button label='AC' click={this.clearMemory} triple></Button>
                <Button label='/' click={this.setOperation} operation></Button>
                <Button label='7' click={this.addDigit}></Button>
                <Button label='8' click={this.addDigit}></Button>
                <Button label='9' click={this.addDigit}></Button>
                <Button label='*' click={this.setOperation} operation></Button>
                <Button label='4' click={this.addDigit}></Button>
                <Button label='5' click={this.addDigit}></Button>
                <Button label='6' click={this.addDigit}></Button>
                <Button label='-' click={this.setOperation} operation></Button>
                <Button label='1' click={this.addDigit}></Button>
                <Button label='2' click={this.addDigit}></Button>
                <Button label='3' click={this.addDigit}></Button>
                <Button label='+' click={this.setOperation}operation></Button>
                <Button label='0' click={this.addDigit} double></Button>
                <Button label='.' click={this.addDigit}></Button>
                <Button label='=' click={this.setOperation} operation></Button>
                
            </div>
        )
    }
}