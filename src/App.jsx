import React, { Component } from 'react'
import { nanoid } from 'nanoid'
import './App.css'

class App extends Component {
  state = {
    contacts: [],
    name: '',
    number: ''
  }

  componentDidMount() {
    const savedContacts = localStorage.getItem('contacts')

    if (savedContacts) {
      this.setState({
        contacts: JSON.parse(savedContacts)
      })
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      localStorage.setItem(
        'contacts',
        JSON.stringify(this.state.contacts)
      )
    }
  }

  handleChange = (e) => {
    const { name, value } = e.target
    this.setState({ [name]: value })
  }

  handleSubmit = (e) => {
    e.preventDefault()

    const newContact = {
      id: nanoid(),
      name: this.state.name,
      number: this.state.number
    }

    this.setState(prev => ({
      contacts: [...prev.contacts, newContact],
      name: '',
      number: ''
    }))
  }

  handleDelete = (id) => {
    this.setState(prev => ({
      contacts: prev.contacts.filter(c => c.id !== id)
    }))
  }

  render() {
    return (
      <div className="container">

        <h1>Phonebook</h1>

        <form onSubmit={this.handleSubmit} className="form">
          <input
            type="text"
            name="name"
            value={this.state.name}
            onChange={this.handleChange}
            placeholder="Name"
          />

          <input
            type="tel"
            name="number"
            value={this.state.number}
            onChange={this.handleChange}
            placeholder="Number"
          />

          <button type="submit">Add contact</button>
        </form>

        <h2>Contacts</h2>

        <ul className="list">
          {this.state.contacts.map(c => (
            <li key={c.id} className="item">
              <span>{c.name}: {c.number}</span>

              <button
                onClick={() => this.handleDelete(c.id)}
                className="delete"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    )
  }
}

export default App