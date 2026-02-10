import './App.css';
import { Link } from 'react-router-dom'; // Import Link for navigation
import FunctionComp from './component/FunctionComp';
import ClassComp from './component/ClassComp';
import StateComp from './component/StateComp';
import EventComp from './component/EventComp';
import ParentComp from './component/ParentComp';
import MyImagesComp from './component/MyImagesComp';
import HoverCounterComp from './component/HoverCounterComp';
import ClickCounterComp from './component/ClickCounterComp';
import ChangeImageComp from './task/ChangeImageComp';
import CounterComp from './task/CounterComp';
import FriendComp from './task/FriendComp';
import SaranComp from './task/LalithComp';
import ToggleImage from './task/ToggleImage';
import ContextComp from './context/ContextComp'; // Correct import

function App() {
  return (
    <ContextComp> {/* Wrap the entire app with ContextComp */}
      <div className="main-container">
        <header className="App-header">
          <h1>Welcome You all in react app</h1>
        </header>
        <Link to="/dashboard">
          <button className="dashboard-button">Go to Dashboard</button>
        </Link>
        <FunctionComp uname="Lalith Kishore" upost="Trainee" /><br />
        <ClassComp ename="Lalith" epost="Trainee" /><br />
        <StateComp /><br />
        <EventComp /><br />
        <ParentComp /><br />
        {/*<HoverCounterComp/>*/}
        {/*<ClickCounterComp/>*/}
        <SaranComp fname="Lalith" lname="Kishore" email="lalith@gmail.com" contact={9884545866} city="Chennai" /><hr />
        <FriendComp fname="Saran" lname="Stephan" email="ss@gmail.com" contact={9087685651} city="Bangalore" /><hr />
        <CounterComp />
        {/*<MyImagesComp/><br/>*/}
        <ToggleImage />
        <ChangeImageComp />
      </div>
    </ContextComp>
  );
}

export default App;