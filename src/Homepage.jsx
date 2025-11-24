import {Link} from 'react-router-dom';
function Homepage(){
    return(
        <>
        <h1>WELCOME TO THE HOMEPAGE!!</h1>
        <Link to='/formpage' >Form</Link>
        <Link to='/taskview'>VIEW-TASKS</Link>
        </>
    );
}
export default Homepage;