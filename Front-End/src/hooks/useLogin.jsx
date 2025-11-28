import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const useLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please fill in both email and password.');
            return;
        }

        setLoading(true);

        try {
            const res = await axios.post('http://localhost:8080/login', {
                email,
                password
            });

            // Store token without JSON.stringify
            localStorage.setItem("jwtToken", res.data);

            navigate("/courses");
        } catch (error) {
            console.error('Login error:', error);
            if (error.response && error.response.data) {
                // Handle new JSON error format
                const errorData = error.response.data;
                if (typeof errorData === 'object' && errorData.message) {
                    setError(errorData.message);
                } else if (typeof errorData === 'string') {
                    setError(errorData);
                } else {
                    setError('Login failed. Please check your credentials.');
                }
            } else {
                setError('Network error. Please check your connection.');
            }
        } finally {
            setLoading(false);
        }
    };

    return { email, setEmail, password, setPassword, handleSubmit, loading, error };
}

export default useLogin;