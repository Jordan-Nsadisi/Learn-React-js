
import './App.css'

function App() {

  const user = {
    name: "Jhon Doe",
    age: 30,
    email: "doe@gmail.com",
    hobbies: ['joué', 'lire', 'coder']
  }

  const getAgeStyle = (age) => {
    if (age < 18) {
      return { background: "red" } //style pour les mineurs
    }
    else if (age < 25) {
      return { background: "brown" } //style pour les jeunes adulte
    }
    else {
      return { background: "gray" } //style deifinitif
    }

  }

  return (
    <div>
      <header>
        <h1>Carte utilisateur</h1>
        <div className='user-card'>
          <div>
            {user.name}
          </div>
          <div>
            {user.age} ans
          </div>
          <div>
            {user.email}
          </div>

          {user.hobbies.map((hobbie, index) => (
            <div key={index} className='hobby' style={getAgeStyle(user.age)}>
              {hobbie}
            </div>
          ))}

        </div>
      </header>
    </div>
  )
}

export default App
