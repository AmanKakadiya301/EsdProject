import React from 'react';
import './CoursesList.css';
import useCoursesList from '../hooks/useCoursesList';
import { FiPlus, FiLogOut, FiBook, FiUser, FiCalendar, FiClock, FiMapPin, FiAward } from 'react-icons/fi';

function CoursesList() {
    const { courses, userInfo, loading, error, handleAddCourse, handleLogout } = useCoursesList();

    if (loading) {
        return (
            <div className="courses-list-page">
                <div className="loading-container">
                    <div className="loader"></div>
                    <p>Loading courses...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="courses-list-page animated-gradient-bg">
            <div className="sparkles-container">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="star"></div>
                ))}
            </div>
            <div className="snowflakes" aria-hidden="true">
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
                <div className="snowflake">❄</div>
                <div className="snowflake">❅</div>
                <div className="snowflake">❆</div>
            </div>
            <div className="courses-header">
                <div className="header-content">
                    <h1 className="courses-title">
                        <FiBook className="title-icon" />
                        Available Courses
                    </h1>
                    <div className="header-user">
                        {userInfo && (
                            <span className="user-welcome">
                                <FiUser /> Welcome, {userInfo.firstName || userInfo.email}
                                {userInfo.role === 'ADMIN' && <span className="admin-badge">Admin</span>}
                            </span>
                        )}
                        <button onClick={handleLogout} className="logout-btn">
                            <FiLogOut /> Logout
                        </button>
                    </div>
                </div>

                {userInfo && userInfo.role === 'ADMIN' && (
                    <button onClick={handleAddCourse} className="add-course-btn">
                        <FiPlus /> Add New Course
                    </button>
                )}
            </div>

            {error && <div className="error-banner">{error}</div>}

            {courses.length === 0 ? (
                <div className="no-courses">
                    <FiBook className="no-courses-icon" />
                    <p>No courses available yet.</p>
                </div>
            ) : (
                <div className="courses-grid">
                    {courses.map((course) => (
                        <div key={course.courseId} className="course-card">
                            <div className="course-header-section">
                                <div className="course-code">{course.courseCode}</div>
                                <div className="course-credits">
                                    <FiAward /> {course.credits} Credits
                                </div>
                            </div>

                            <h2 className="course-name">{course.name}</h2>
                            <p className="course-description">{course.description || 'No description available'}</p>

                            <div className="course-details">
                                <div className="detail-item">
                                    <div className="detail-header">
                                        <FiUser className="detail-icon" />
                                        <span className="detail-label">Faculty:</span>
                                    </div>
                                    <span className="detail-value">{course.faculty || 'TBA'}</span>
                                </div>

                                <div className="detail-item">
                                    <div className="detail-header">
                                        <FiCalendar className="detail-icon" />
                                        <span className="detail-label">Year / Term:</span>
                                    </div>
                                    <span className="detail-value">{course.year} / {course.term}</span>
                                </div>

                                {course.time && (
                                    <div className="detail-item">
                                        <div className="detail-header">
                                            <FiClock className="detail-icon" />
                                            <span className="detail-label">Time:</span>
                                        </div>
                                        <span className="detail-value">{course.time}</span>
                                    </div>
                                )}

                                {course.days && course.days.length > 0 && (
                                    <div className="detail-item">
                                        <div className="detail-header">
                                            <FiCalendar className="detail-icon" />
                                            <span className="detail-label">Days:</span>
                                        </div>
                                        <span className="detail-value">{course.days.join(', ')}</span>
                                    </div>
                                )}

                                {course.room && course.building && (
                                    <div className="detail-item">
                                        <div className="detail-header">
                                            <FiMapPin className="detail-icon" />
                                            <span className="detail-label">Location:</span>
                                        </div>
                                        <span className="detail-value">{course.building} - {course.room}</span>
                                    </div>
                                )}

                                <div className="detail-item">
                                    <div className="detail-header">
                                        <span className="detail-label">Capacity:</span>
                                    </div>
                                    <span className="detail-value">{course.capacity} students</span>
                                </div>

                                {course.specialisation && (
                                    <div className="detail-item">
                                        <div className="detail-header">
                                            <span className="detail-label">Specialisation:</span>
                                        </div>
                                        <span className="detail-value specialisation-tag">{course.specialisation}</span>
                                    </div>
                                )}

                                {course.prerequisites && course.prerequisites.length > 0 && (
                                    <div className="detail-item prerequisites">
                                        <div className="detail-header">
                                            <span className="detail-label">Prerequisites:</span>
                                        </div>
                                        <span className="detail-value">{course.prerequisites.join(', ')}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CoursesList;
