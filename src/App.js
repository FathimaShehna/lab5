
import {Link, useNavigate} from "react-router-dom";

function App() {
  
  const navigate = useNavigate();

  function goToUserPage(){
    navigate('/student/Riya')
  } 

  return (
    <div style={{ padding: "20px" }}>
      <h1>Student List</h1>

      <ul>
        <li>
          <Link to="/student/Alexa">Alexa</Link>
        </li>

        <li>
          <Link to="/student/John">John</Link>
        </li>

        <li>
          <Link to="/student/Emma">Emma</Link>
        </li>
      </ul>

      <button onClick={goToUserPage}>
        Go to Default Student
      </button>
    </div>
  );
}

export default App;