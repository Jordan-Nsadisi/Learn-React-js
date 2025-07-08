
import './App.css'

function App() {

  const user = {
    name: "Jhon Doe",
    age: 17,
    email: "doe@gmail.com"
  }

  return (
    <div>
      <header>
        <h1>Carte utilisateur</h1>
        <div>
          <div>
            {user.name}
          </div>
          <div>
            {user.age}
          </div>
          <div>
            {user.email}
          </div>
        </div>
      </header>
    </div>
  )
}

export default App
