const ChatItem = ({ user, onClick }) => {
  return (
    <div
      className="d-flex align-items-center p-2 mb-2 border rounded"
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      <img
        src={user.profilePic || "https://via.placeholder.com/40"}
        alt="profile"
        className="rounded-circle me-2"
        width="40"
        height="40"
      />
      <div>
        <strong>{user.name}</strong>
        <br />
        <small className="text-muted">Tap to chat</small>
      </div>
    </div>
  );
};

export default ChatItem;
