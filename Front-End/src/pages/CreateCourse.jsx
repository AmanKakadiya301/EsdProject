import React, { useState, useEffect } from 'react';
import './CreateCourse.css';
import axios from 'axios';
import useCreateCourse from '../hooks/useCreateCourse';
import { useNavigate } from 'react-router-dom';
import { Select } from 'antd';

const { Option } = Select;

function CreateCourse() {
    const { formData, prerequisiteOptions, setPrerequisiteOptions, specialisationOptions, setSpecialisationOptions, handleChange, handleSpecialisationChange, handlePrerequisiteChange, handleDays, handleSubmit } = useCreateCourse();
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        if (!token) {
            alert('Please log in to continue.');
            navigate('/');
            return;
        }

        const fetchSpecialisation = async () => {
            try {
                const res = await axios.get('http://localhost:8080/specialisation-names', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setSpecialisationOptions(res.data);
            } catch (e) {
                console.error('Error fetching specialisations:', e);
                if (e.response && e.response.status === 401) {
                    alert('Session expired. Please log in again.');
                    navigate('/');
                }
            }
        }

        const fetchPrecourse = async () => {
            try {
                const res = await axios.get('http://localhost:8080/course-names', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setPrerequisiteOptions(res.data);
            } catch (e) {
                console.error('Error fetching prerequisites:', e);
                if (e.response && e.response.status === 401) {
                    // Alert already shown by fetchSpecialisation if both fail
                }
            }
        }

        fetchSpecialisation();
        fetchPrecourse();
    }, []);

    return (
        <div className="create-course-page">
            <div className="snowflakes-container">
                {[...Array(50)].map((_, i) => (
                    <div key={i} className="snowflake"></div>
                ))}
            </div>
            <div className="glass-create-card">
                <form onSubmit={handleSubmit}>
                    <h1 className="create-course-title">Create Course</h1>

                    <div className="form-row">
                        <div>
                            <label htmlFor="courseCode" className="form-label">Course Code</label>
                            <input
                                type="text"
                                id="courseCode"
                                name="courseCode"
                                placeholder="Enter Course Code"
                                value={formData.courseCode}
                                onChange={handleChange}
                                className="create-input"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="name" className="form-label">Course Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter Course Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>
                    </div>

                    <div className="form-row-full">
                        <label htmlFor="description" className="form-label">Description</label>
                        <input
                            type="text"
                            id="description"
                            name="description"
                            placeholder="Enter Course Description"
                            value={formData.description}
                            onChange={handleChange}
                            className="create-input"
                        />
                    </div>

                    <div className="form-row">
                        <div>
                            <label htmlFor="year" className="form-label">Year</label>
                            <input
                                type="number"
                                id="year"
                                name="year"
                                placeholder="Enter Year"
                                value={formData.year}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="term" className="form-label">Term</label>
                            <input
                                type="number"
                                id="term"
                                name="term"
                                placeholder="Enter Term"
                                value={formData.term}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div>
                            <label htmlFor="faculty" className="form-label">Faculty</label>
                            <input
                                type="text"
                                id="faculty"
                                name="faculty"
                                placeholder="Enter Faculty Name"
                                value={formData.faculty}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="credits" className="form-label">Credits</label>
                            <input
                                type="number"
                                id="credits"
                                name="credits"
                                placeholder="Enter Credits"
                                value={formData.credits}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div>
                            <label htmlFor="capacity" className="form-label">Capacity</label>
                            <input
                                type="number"
                                id="capacity"
                                name="capacity"
                                placeholder="Enter Course Capacity"
                                value={formData.capacity}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="time" className="form-label">Time</label>
                            <input
                                type="time"
                                id="time"
                                name="time"
                                placeholder="Enter Course time"
                                value={formData.time}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>
                    </div>

                    <div className="form-row-full">
                        <label htmlFor="day" className="form-label">Days</label>
                        <Select
                            mode="multiple"
                            placeholder="Select Days"
                            id="day"
                            name="day"
                            value={formData.day}
                            onChange={handleDays}
                            className="create-select"
                            style={{ width: '100%' }}
                        >
                            <Option value="Monday">Monday</Option>
                            <Option value="Tuesday">Tuesday</Option>
                            <Option value="Wednesday">Wednesday</Option>
                            <Option value="Thursday">Thursday</Option>
                            <Option value="Friday">Friday</Option>
                            <Option value="Saturday">Saturday</Option>
                            <Option value="Sunday">Sunday</Option>
                        </Select>
                    </div>

                    <div className="form-row">
                        <div>
                            <label htmlFor="room" className="form-label">Room</label>
                            <input
                                type="text"
                                id="room"
                                name="room"
                                placeholder="Enter Room Number"
                                value={formData.room}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="building" className="form-label">Building</label>
                            <input
                                type="text"
                                id="building"
                                name="building"
                                placeholder="Enter Building Name"
                                value={formData.building}
                                onChange={handleChange}
                                className="create-input"
                            />
                        </div>
                    </div>

                    <div className="form-row-full">
                        <label htmlFor="specialisationName" className="form-label">Specialisation</label>
                        <Select
                            placeholder="Select Specialisation"
                            id="specialisationName"
                            name="specialisationName"
                            value={formData.specialisationName}
                            onChange={handleSpecialisationChange}
                            className="create-select"
                            style={{ width: '100%' }}
                        >
                            {specialisationOptions.map((op, index) => (
                                <Option key={index} value={op}>{op}</Option>
                            ))}
                        </Select>
                    </div>

                    <div className="form-row-full">
                        <label htmlFor="prerequisiteName" className="form-label">Prerequisites</label>
                        <Select
                            mode="multiple"
                            placeholder="Select Prerequisites"
                            id="prerequisiteName"
                            name="prerequisiteName"
                            value={formData.prerequisiteName}
                            onChange={handlePrerequisiteChange}
                            className="create-select"
                            style={{ width: '100%' }}
                        >
                            {prerequisiteOptions.map((op, index) => (
                                <Option key={index} value={op}>{op}</Option>
                            ))}
                        </Select>
                    </div>

                    <div className="form-row-full">
                        <label htmlFor="preDescription" className="form-label">Prerequisite Description</label>
                        <textarea
                            id="preDescription"
                            name="preDescription"
                            placeholder="Enter Prerequisite Description"
                            value={formData.preDescription}
                            onChange={handleChange}
                            className="create-input"
                        />
                    </div>

                    <button type="submit" className="create-submit-btn">
                        Create Course
                    </button>

                    <button type="button" onClick={() => navigate('/courses')} className="create-back-btn">
                        Back to Courses
                    </button>
                </form>
            </div>
        </div>
    );
}

export default CreateCourse;