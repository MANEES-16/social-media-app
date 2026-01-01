const Profile = () => {
  const token = localStorage.getItem("token");

  return (
    <div className="container mt-4">
      <h2>Profile</h2>
      {token ? <p>Logged in</p> : <p>Please login</p>}
    </div>
  );
};

export default Profile;
