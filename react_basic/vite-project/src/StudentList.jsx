import { useEffect, useState } from "react";

const StudentList = () => {
    const [students, setStudent] = useState(() => {
        try {
            const isSaved = localStorage.getItem("students");
            return isSaved ? JSON.parse(isSaved) : [];
        } catch {
            return [];
        }
    })
    const [studentName, setStudentName] = useState('');
    
    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students))
    }, [students]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!studentName.trim()) return;

        console.log(studentName);
        setStudent(prev => [...prev, studentName.trim()]);
        setStudentName('');
    }
    
    const handleChange = (e) => {
        setStudentName(e.target.value);
    }
    
    const handleResetList = () => {
        setStudent([]);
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
                <button onClick={handleResetList}>Reset list</button>

            <ul>
                {students.map((student, index) => (
                    <li key={index}>{student}</li>
                ))}
            </ul>
        </>
    )

}

export default StudentList;