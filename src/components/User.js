import { Link, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function User() {
    const {name} = useParams();
    const navigate = useNavigate();
    function goToHomePage(){
        navigate('/')
    }
    return <div>
       
        <div className="container">
            <div className="Row">
                <div className="col-md-6 offset-md-3">
                    <h1>User</h1>
                    <p>
                       Welcome, {name}! 
                    </p>
                    
                    <Link to="/" className="btn btn-info">Go Home</Link>
                    <button className="btn btn-primary" onClick={goToHomePage}>Go Home (Programmatically)</button>
                </div>
            </div>
        </div>
    </div>;
}

export default User;