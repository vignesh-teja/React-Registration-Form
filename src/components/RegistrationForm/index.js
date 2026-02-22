// Write your JS code here
import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {
    displayfNError: false,
    displaylNError: false,
    isSubmitted: false,
    firstNameValue: '',
    lastNameValue: '',
  }

  onReSubmitBtnClick = () => {
    this.setState({
      displayfNError: false,
      displaylNError: false,
      isSubmitted: false,
      firstNameValue: '',
      lastNameValue: '',
    })
  }

  onBlurFirstName = event => {
    if (event.target.value === '') {
      this.setState({displayfNError: true})
    } else {
      this.setState({displayfNError: false})
    }
  }

  onBlurLastName = event => {
    if (event.target.value === '') {
      this.setState({displaylNError: true})
    } else {
      this.setState({displaylNError: false})
    }
  }

  onChangeFirstName = event => {
    this.setState({firstNameValue: event.target.value})
  }

  onChangeSecondName = event => {
    this.setState({lastNameValue: event.target.value})
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {firstNameValue, lastNameValue} = this.state
    if (firstNameValue === '') {
      this.setState({displayfNError: true})
    } else {
      this.setState({displayfNError: false})
    }
    if (lastNameValue === '') {
      this.setState({displaylNError: true})
    } else {
      this.setState({displaylNError: false})
    }
    if (firstNameValue !== '' && lastNameValue !== '') {
      this.setState({
        isSubmitted: true,
        firstNameValue: '',
        lastNameValue: '',
      })
    }
  }

  render() {
    const {
      displayfNError,
      displaylNError,
      isSubmitted,
      firstNameValue,
      lastNameValue,
    } = this.state
    console.log(isSubmitted)
    const errorClassName = displayfNError ? 'error-ip' : null
    const errorClassName1 = displaylNError ? 'error-ip' : null
    return (
      <div className="bg-container">
        <h1 className="title">Registration</h1>
        {isSubmitted ? (
          <div className="resubmit-form-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
              alt="success"
              className="success-img"
            />
            <p className="desc">Submitted Successfully</p>
            <button
              className="submit-btn btn"
              type="button"
              onClick={this.onReSubmitBtnClick}
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          <>
            <form className="form-container" onSubmit={this.onSubmitForm}>
              <label htmlFor="fname">FIRST NAME</label>
              <input
                id="fname"
                type="text"
                className={`ip ${errorClassName}`}
                value={firstNameValue}
                onBlur={this.onBlurFirstName}
                placeholder="First Name"
                onChange={this.onChangeFirstName}
              />
              {displayfNError && <p className="error-msg">*Required</p>}
              <label htmlFor="lname">LAST NAME</label>
              <input
                id="lname"
                type="text"
                className={`ip ${errorClassName1}`}
                value={lastNameValue}
                onBlur={this.onBlurLastName}
                onChange={this.onChangeSecondName}
                placeholder="Last Name"
              />
              {displaylNError && <p className="error-msg">*Required</p>}
              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>
          </>
        )}
      </div>
    )
  }
}

export default RegistrationForm
