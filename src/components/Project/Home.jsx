import { Link } from "react-router-dom";
import IncrementDecrement from "./IncrementDecrement";

const Home =()=>{
return ( 
<div>

<Link to="/about">About</Link>

<div> This is Home</div>
<IncrementDecrement/>
</div>
);
};
export default Home;
