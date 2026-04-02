import React, { useState } from 'react';

const TEACHERS = [
  { id: 1, name: 'Dr. Sarah Wilson', dept: 'Computer Science', role: 'Professor', avatar: 'SW' },
  { id: 2, name: 'Prof. James Chen', dept: 'Mathematics', role: 'Associate Professor', avatar: 'JC' },
  { id: 3, name: 'Dr. Elena Rodriguez', dept: 'Physics', role: 'Assistant Professor', avatar: 'ER' },
  { id: 4, name: 'Prof. Michael Brown', dept: 'Computer Science', role: 'Professor', avatar: 'MB' },
  { id: 5, name: 'Dr. Lisa Gordan', dept: 'Engineering', role: 'Senior Lecturer', avatar: 'LG' },
];

const DEPTS = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Engineering'];

export default function TeacherPanel({ messages = [] }) {
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState(1);

  const filteredTeachers = selectedDept === 'All' 
    ? TEACHERS 
    : TEACHERS.filter(t => t.dept === selectedDept);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: '650px' }}>
      <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Faculty Directory</h3>
      
      {/* Search/Filter Bar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Filter by Department
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {DEPTS.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              style={{
                padding: '6px 12px',
                borderRadius: '20px',
                border: '1px solid',
                borderColor: selectedDept === dept ? 'var(--color-purple)' : '#e2e8f0',
                background: selectedDept === dept ? '#eef2ff' : 'white',
                color: selectedDept === dept ? 'var(--color-purple)' : 'var(--text-muted)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      <div className="custom-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingRight: '4px' }}>
        {filteredTeachers.map(teacher => {
          const teacherMessage = messages.find(m => m.teacher === teacher.name);
          
          return (
            <div 
              key={teacher.id}
              onClick={() => setSelectedTeacher(teacher.id)}
              className={`teacher-item ${selectedTeacher === teacher.id ? 'active' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                padding: '0.75rem',
                borderRadius: '12px',
                cursor: 'pointer',
                marginBottom: '0.5rem',
                transition: 'all 0.2s',
                border: '2px solid transparent',
                background: selectedTeacher === teacher.id ? '#f1f5f9' : 'transparent'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: selectedTeacher === teacher.id ? 'var(--color-purple)' : '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: selectedTeacher === teacher.id ? 'white' : '#64748b',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                marginRight: '12px',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                {teacher.avatar}
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {teacher.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {teacher.dept}
                </div>
                {teacherMessage && (
                   <div style={{ 
                     marginTop: '6px', 
                     padding: '4px 8px', 
                     background: 'white', 
                     borderRadius: '6px', 
                     fontSize: '0.75rem', 
                     color: '#1e293b',
                     border: '1px solid #e2e8f0',
                     fontStyle: 'italic',
                     display: 'flex',
                     alignItems: 'center',
                     gap: '5px'
                   }}>
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                       <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                     </svg>
                     <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                       {teacherMessage.text}
                     </span>
                   </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
