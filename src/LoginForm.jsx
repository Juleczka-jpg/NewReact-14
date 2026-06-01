import { useState } from 'react'

function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isEmailValid = email.includes('@');
    const isPasswordValid = password.length >= 8;
    const isConfirmPasswordValid = confirmPassword === password && confirmPassword.length > 0;

    const isFormValid = isEmailValid && isPasswordValid && isConfirmPasswordValid;

    function handleSubmit(event) {
        event.preventDefault();
        if (isFormValid) {
            setIsSubmitted(true);
            setEmail('');
            setPassword('');
            setConfirmPassword('');
        }
    }

    function renderStatus(isValid, errorMessage) {
        if (isValid) {
            return <span style={{ color: 'green', fontSize: '14px' }}>OK</span>;
        }
        return <span style={{ color: 'red', fontSize: '14px' }}>{errorMessage}</span>;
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
                    onChange={(e) => { setEmail(e.target.value); setIsSubmitted(false); }}
                />
                {renderStatus(isEmailValid, "Email musi zawierać znak @")}

                <input type="password"
                    name="password"
                    placeholder="Twoje hasło"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setIsSubmitted(false); }} 
                />
                {renderStatus(isPasswordValid, "Hasło musi mieć minimum 8 znaków")}

                <label>Potwierdź hasło:</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); setIsSubmitted(false); }} 
                    placeholder="Powtórz hasło"
                />
                {renderStatus(isConfirmPasswordValid, "Hasła muszą być identyczne")}

                <button disabled={!isFormValid}>
                    Zarejestruj
                </button>

            </form>        

            {isSubmitted && (
                <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e9', border: '1px solid green', borderRadius: '4px', color: 'green', textAlign: 'center' }}>
                    Rejestracja przebiegła pomyślnie!
                </div>
            )}

        </div>
    )
}

export default LoginForm
