import { useState } from "react";

const StudentList = () => {
    const [students, setStudent] = useState([]);
    const [studentName, setStudentName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(studentName);
        setStudent(prev => [...prev, studentName.trim()]);
        setStudentName('');
    }
    
    const handleChange = (e) => {
        setStudentName(e.target.value);
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Enter student:</label>
                    <input type="text" value={studentName} onChange={handleChange} />
                </div>
                <div>
                    <button>Submit student</button>
                </div>
            </form>

            <ul>
                {students.map((student, index) => (
                    <li key={index}>{student}</li>
                ))}
            </ul>
        </>
    )

}

export default StudentList;