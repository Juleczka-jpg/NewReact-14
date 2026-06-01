import { useState } from 'react'
import './App.css'

function ContactForm() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(''); 
    const [submittedData, setSubmittedData] = useState(null);

    const isFormValid = email.trim() !== '' && message.trim() !== ''; 

    function handleSubmit(event) {
        event.preventDefault();
        console.log('Formularz wysłany!', event);
        setSubmittedData({ email, message }); 
        setEmail('');
        setMessage('');
    } 

    return (
      <div>
            <form onSubmit={handleSubmit} style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                padding: '20px',
                gap: '15px',
            }}>
                <input type="email"
                    name="email"
                    placeholder="Twój email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                /> 

                <textarea name="message"
                    placeholder="Twoja wiadomość"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                >
                </textarea>

                <button disabled={!isFormValid}>
                    {isFormValid ? 'Wyślij' : 'Wypełnij pola'} 
                </button>
            </form>

                {submittedData && (
                    <div style={{
                        padding: '15px',
                    }}>
                        <h3>Wysłane dane:</h3>
                        <p>Email: {submittedData.email}</p>
                        <p>Wiadomość: {submittedData.message}</p>
                    </div>
                )}
      </div>
  )
}

export default ContactForm
