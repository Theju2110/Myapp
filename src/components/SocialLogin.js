import googleIcon from "../assets/google.png";
import facebookIcon from "../assets/fb.png";
import "./SocialLogin.css";

export default function SocialLogin() {
  return (
    <div className="social-btns">

      {/* GOOGLE LOGIN */}
      <button className="google-btn">
        <img 
          src={googleIcon}
          alt="Google Icon"
          className="social-icon"
        />
        Login with Google
      </button>

      {/* FACEBOOK LOGIN */}
      <button className="facebook-btn">
        <img 
          src={facebookIcon}
          alt="Facebook Icon"
          className="social-icon"
        />
        Login with Facebook
      </button>

    </div>
  );
}
