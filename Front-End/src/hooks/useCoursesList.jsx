import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const useCoursesList = () => {
    const [courses, setCourses] = useState([]);
    const [userInfo, setUserInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            // Check for token in URL (from OAuth redirect)
            const urlParams = new URLSearchParams(window.location.search);
            const urlToken = urlParams.get('token');

            if (urlToken) {
                localStorage.setItem('jwtToken', urlToken);
                // Remove token from URL for cleaner UI
                window.history.replaceState({}, document.title, window.location.pathname);
            }

            const token = localStorage.getItem('jwtToken');

            if (!token) {
                navigate('/');
                return;
            }

            try {
                // Fetch courses (public endpoint)
                const coursesRes = await axios.get('http://localhost:8080/api/courses');
                setCourses(coursesRes.data);

                // Fetch user info (requires auth)
                const userRes = await axios.get('http://localhost:8080/api/user/me', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setUserInfo(userRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
                if (err.response && err.response.status === 401) {
                    localStorage.removeItem('jwtToken');
                    navigate('/');
                } else if (err.response && err.response.data) {
                    const errorData = err.response.data;
                    if (typeof errorData === 'object' && errorData.message) {
                        setError(errorData.message);
                    } else {
                        setError('Failed to load courses. Please try again.');
                    }
                } else {
                    setError('Failed to load courses. Please try again.');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleAddCourse = () => {
        navigate('/create-course');
    };

    const handleLogout = () => {
        localStorage.removeItem('jwtToken');
        navigate('/');
    };

    return { courses, userInfo, loading, error, handleAddCourse, handleLogout };
};

export default useCoursesList;
