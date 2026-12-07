import Avatar from "../Avatar";
import "./WhatsNew.css";
const WhatsNew = () => {
  return (
    <div className="Whatsnew">
      <div className="icon-text">
        <Avatar />
        <input
          className="input"
          type="text"
          id="whats-new-input"
          placeholder="Что у вас нового?"
        />
      </div>
      <div className="buttons">
        <button type="button" className="button publishBtn">
          Опубликовать
        </button>
      </div>
    </div>
  );
};

export default WhatsNew;
