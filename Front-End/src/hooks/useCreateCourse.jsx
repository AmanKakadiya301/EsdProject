import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const useCreateCourse = () => {
    const [formData, setFormData] = useState({
        courseCode: '',
        name: '',
        description: '',
        year: '',
        term: '',
        faculty: '',
        credits: '',
        capacity: '',
        time: '',
        day: [],
        room: '',
        building: '',
        specialisationName: '',
        prerequisiteName: [],
        preDescription: ''
    });
    const [prerequisiteOptions, setPrerequisiteOptions] = useState([]);
    const [specialisationOptions, setSpecialisationOptions] = useState([]);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handlePrerequisiteChange = (selectedCourses) => {
        setFormData((prevData) => ({
            ...prevData,
            prerequisiteName: selectedCourses,
        }));
    };

    const handleSpecialisationChange = (selectedSpecialisation) => {
        setFormData((prevData) => ({
            ...prevData,
            specialisationName: selectedSpecialisation,
        }));
    };

    const handleDays = (selectedDays) => {
        setFormData((prevData) => ({
            ...prevData,
            day: selectedDays,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation: Check all required fields
        const missingFields = [];

        if (!formData.courseCode.trim()) missingFields.push('Course Code');
        if (!formData.name.trim()) missingFields.push('Course Name');
        if (!formData.description.trim()) missingFields.push('Description');
        if (!formData.year) missingFields.push('Year');
        if (!formData.term) missingFields.push('Term');
        if (!formData.faculty.trim()) missingFields.push('Faculty');
        if (!formData.credits) missingFields.push('Credits');
        if (!formData.capacity) missingFields.push('Capacity');
        if (!formData.time) missingFields.push('Time');
        if (formData.day.length === 0) missingFields.push('Days (select at least one)');
        if (!formData.room.trim()) missingFields.push('Room');
        if (!formData.building.trim()) missingFields.push('Building');
        if (!formData.specialisationName) missingFields.push('Specialisation');

        if (missingFields.length > 0) {
            alert(`⚠️ Please fill in all required fields:\n\n${missingFields.join('\n')}`);
            return;
        }

        const token = localStorage.getItem('jwtToken');
        if (!token) {
            alert('You are not logged in. Please log in again.');
            navigate('/');
            return;
        }

        // Convert numeric fields to numbers
        const payload = {
            ...formData,
            year: Number(formData.year),
            term: Number(formData.term),
            credits: Number(formData.credits),
            capacity: Number(formData.capacity)
        };

        try {
            const res = await axios.post('http://localhost:8080/create-course',
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                },
            );

            if (res.status === 200) {
                console.log('Form Submitted', payload);
                alert('✅ Course created successfully!');
                navigate('/courses');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            if (error.response) {
                if (error.response.status === 401) {
                    alert('Session expired. Please log in again.');
                    navigate('/');
                } else if (error.response.status === 409) {
                    // Duplicate/conflict error
                    alert(`❌ ${error.response.data || 'Course with this code or name already exists'}`);
                } else {
                    alert(`❌ Error: ${error.response.data || 'Failed to create course'}`);
                }
            } else {
                alert('Network error. Please check your connection.');
            }
        }
    };

    return { formData, prerequisiteOptions, setPrerequisiteOptions, specialisationOptions, setSpecialisationOptions, handleChange, handleSpecialisationChange, handlePrerequisiteChange, handleDays, handleSubmit }
}
export default useCreateCourse;