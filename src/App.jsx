
import { useState } from 'react'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState('')
  const [person, setPerson] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [offeringSkill, setOfferingSkill] = useState('')
  const [swaps, setSwaps] = useState([])
  const people = [
    {
      id: 1,
      name: "Priya Sharma",
      skill: "AI/Machine Learning",
      level: "Beginner",
      description: "I can teach basic AI concepts.",
      image: "/images/priya.png"
    },
    {
      id: 2,
      name: "Rahul Verma",
      skill: "Project Management",
      level: "Intermediate",
      description: "I can teach project planning.",
      image: "/images/rahul.png"
    },
    {
      id: 3,
      name: "Anjali Patel",
      skill: "Language Learning",
      level: "Advanced",
      description: "I can help improve English speaking.",
      image: "/images/anjali.png"
    },
    {
      id: 4,
      name: "Vikram Singh",
      skill: "AI/Machine Learning",
      level: "Intermediate",
      description: "I can teach machine learning algorithms.",
      image: "/images/Vikram Singh.png"
    },
    {
      id: 5,
      name: "Sneha Gupta",
      skill: "Project Management",
      level: "Beginner",
      description: "I can teach project scheduling.",
      image: "/images/sneha.png"
    },
    {
      id: 6,
      name: "Rohit Kumar",
      skill: "Language Learning",
      level: "Intermediate",
      description: "I can help with Spanish language skills.",
      image: "/images/rohit.png"
    },
    {
      id: 7,
      name: "Jiya Gupta",
      skill: "Project Management",
      level: "Advanced",
      description: "I can help you learn advanced project management.",
      image: "/images/jiya.png"
    }
  ]
  const skills = [
    {
      id: 1,
      title: "Project Management",
      description: "Manage projects and teams effectively",
      icon: "⭐"
    },
    {
      id: 2,
      title: "AI/Machine Learning",
      description: "Work with AI models and data science",
      icon: "🌟"
    },
    {
      id: 3,
      title: "Language Learning",
      description: "Improve your language and communication skills",
      icon: "✨"
    }
  ]
  const filteredPeople = people.filter(
    (p) => p.skill === selectedSkill
  )

  const currentperson = filteredPeople[person]
  const filteredSkills = skills.filter((skill) =>
    skill.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  const handleSaveSwap = () => {
    if (!offeringSkill.trim() || !currentperson) {
      alert("Please enter a skill you can offer!")
      return
    }

    const newSwap = {
      id: Date.now(),
      teacherName: currentperson.name,
      skill: currentperson.skill,
      offering: offeringSkill.trim(),
      status: "Completed"
    }

    setSwaps((previousSwaps) => [...previousSwaps, newSwap])
    setOfferingSkill('')
    setIsModalOpen(false)
    setCurrentPage('swaps')
  }

  return (
    <div className="App">

      {/* HEADER - Visible on both pages */}
      <div className="App-header">
        <h1>🔄 SwepSkills</h1>

        <button onClick={() => setCurrentPage('dashboard')}>
          🏠 Dashboard
        </button>

        <button onClick={() => setCurrentPage('swaps')}>
          🤝 Swaps
        </button>

        <button>👤 Profile</button>
        <button>🚪 Sign Out</button>
      </div>
      {currentPage === 'dashboard' && (
        <>

          <div className="mid">
            <h1>Discover Skills to Learn ✈️</h1>
            <p>
              Find the perfect skill to learn from amazing teachers
              in our community
            </p>
          </div>

          <div className="midsearchbar">
            <input
              type="text"
              placeholder="🔍 Search skills or teachers...."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select id="skill-level" name="skill-level">
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="skill-cards">
            {filteredSkills.map((skill) => (
              <div key={skill.id}>
                <h1>{skill.icon}</h1>
                <h2>{skill.title}</h2>
                <p>{skill.description}</p>

                <button
                  onClick={() => {
                    setSelectedSkill(skill.title)
                    setPerson(0)
                    setOfferingSkill('')
                    setIsModalOpen(true)
                  }}
                >
                  💫 Swap Now
                </button>
              </div>
            ))}
          </div>
          {isModalOpen && (
            <div className="modal-overlay">
              <div className="swap-modal">

                <button
                  className="close-button"
                  onClick={() => setIsModalOpen(false)}
                >
                  ✕
                </button>

                {currentperson ? (
                  <>
                    <img
                      src={currentperson.image}
                      alt={currentperson.name}
                      className="profile-image"
                    />

                    <h2>{currentperson.name}</h2>
                    <h2>{currentperson.skill}</h2>
                    <p>{currentperson.description}</p>
                  </>
                ) : (
                  <p>No person available for this skill.</p>
                )}

                <h2>{selectedSkill}</h2>

                <p>Choose a skill you can offer in return.</p>

                <input
                  type="text"
                  placeholder="Enter your skill..."
                  value={offeringSkill}
                  onChange={(e) => setOfferingSkill(e.target.value)}
                />

                <button onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>

                <button onClick={handleSaveSwap}>
                  Save
                </button>

                <button
                  onClick={() => {
                    if (person < filteredPeople.length - 1) {
                      setPerson(person + 1)
                    }
                  }}
                  disabled={person >= filteredPeople.length - 1}
                >
                  Next Person →
                </button>

                <button
                  onClick={() => {
                    if (person > 0) {
                      setPerson(person - 1)
                    }
                  }}
                  disabled={person <= 0}
                >
                  ← Previous Person
                </button>

              </div>
            </div>
          )}

        </>
      )}
      {currentPage === 'swaps' && (
        <div className="my-swaps">

          <h1>🤝 My Swap History</h1>

          <h3>Total Swaps: {swaps.length}</h3>

          {swaps.length === 0 ? (
            <p>You haven't saved any swaps yet.</p>
          ) : (
            <div className="swap-list">
              {swaps.map((swap) => (
                <div className="swap-card" key={swap.id}>

                  <h2>{swap.teacherName}</h2>

                  <p>
                    <strong>Learning:</strong> {swap.skill}
                  </p>

                  <p>
                    <strong>Offering:</strong> {swap.offering}
                  </p>

                  <p>
                    <strong>Status:</strong> {swap.status}
                  </p>

                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  )
}
