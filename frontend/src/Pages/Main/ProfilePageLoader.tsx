import "./ProfilePageLoader.css";

const ProfilePageLoader = () => {
  return (
    <div className="ProfilePageLoader">
      <div className="headerLoader">
        <div className="backgroundLoader skelet">
          <div className="avatarContainerLoader">
            <div className="avatarLoader skelet" />
          </div>
        </div>

        <div className="userDataLoader">
          <div className="usernameLoader skelet" />
          <div className="ProfileButtonLoader skelet" />
        </div>

        <div className="bioLoader skelet" />
      </div>

      <div className="postContainerLoader">
        {/* WhatsNew */}
        <div className="whatsNewLoader skelet">
          <div className="whatsNewAvatarLoader skelet" />
          <div className="whatsNewInputLoader skelet" />
        </div>

        <div className="postsTitleLoader skelet" />

        {/* Posts */}
        {[1, 2, 3].map((item) => (
          <div className="postLoader" key={item}>
            <header className="postHeaderLoader">
              <div className="img-userLoader">
                <div className="imgLoader skelet" />
                <div className="postUsernameLoader skelet" />
              </div>

              <div className="edit-buttonLoader skelet" />
            </header>

            <div className="dataLoader">
              <div className="titleLoader skelet" />
              <div className="descriptionLoader skelet" />
              <div className="descriptionShortLoader skelet" />
              <div className="mediaLoader skelet" />
            </div>

            <div className="actionsLoader">
              <div className="likeLoader skelet" />
              <div className="commentLoader skelet" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfilePageLoader;
