
import './App.css'
import { Badge } from './pages/components/badge'
import { CounterEffect } from './pages/components/counterEffect'
import { Parent } from './pages/components/parent'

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

      <main>
        <h1>Badges en React</h1>
        <div>
          <Badge>
            Principal
          </Badge>
          <Badge type="success">
            success
          </Badge>
          <Badge type="warning">
            warning
          </Badge>
          <Badge type="error">
            error
          </Badge>
        </div>

        <div className="divContain">
          <Parent />
        </div>

        <div>
          <CounterEffect/>
        </div>
      </main>
    </div>
  )
}

export default App
