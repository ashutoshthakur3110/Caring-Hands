import '../css/LikeIdea.css'
import { useNavigate } from "react-router-dom";

const LikeIdea = () => {
    const navigate = useNavigate();
    return(
        <div className='LikeIdea'>
        <h1>Like the Idea? Join the Caring Hands <button className='join' onClick={() => navigate("/joinow")}>Join Now</button></h1>
        
        
        </div>
    )
}

export default LikeIdea;