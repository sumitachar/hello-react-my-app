import React, { useState } from 'react'
import '../css/Card.css'

const MyCard = ({userDetails, setUserDetails}) => {
    const [isEditing, setIsEditing] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setUserDetails({ ...userDetails, [name]: value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsEditing(false)
    }

    return (
        <div className="form-container">
            {!isEditing ? (
                <>
                    <div className="card">
                        <h2>User Details</h2>
                        <p><strong>Name:</strong> {userDetails.name}</p>
                        <p><strong>Roll:</strong> {userDetails.roll}</p>
                        <p><strong>Age:</strong> {userDetails.age}</p>
                        <p><strong>Mobile:</strong> {userDetails.mobile}</p>
                        <p><strong>Address:</strong> {userDetails.address}</p>
                        <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
                    </div>
                </>
            ) : (
                <form onSubmit={handleSubmit} className="user-form">
                    <h2>Edit User Details</h2>
                    <input type="text" name="name" value={userDetails.name} onChange={handleChange} placeholder="Enter name" />
                    <input type="text" name="roll" value={userDetails.roll} onChange={handleChange} placeholder="Enter roll number" />
                    <input type="number" name="age" value={userDetails.age} onChange={handleChange} placeholder="Enter age" />
                    <input type="text" name="mobile" value={userDetails.mobile} onChange={handleChange} placeholder="Enter mobile number" />
                    <input type="text" name="address" value={userDetails.address} onChange={handleChange} placeholder="Enter address" />
                    <div className="btn-group">
                        <button type="submit" className="save-btn">Save</button>
                        <button type="button" className="cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                    </div>
                </form>
            )}
        </div>
    )
}

export default MyCard
