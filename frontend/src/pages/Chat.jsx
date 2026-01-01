import { useEffect, useState } from "react";
import ChatList from "../components/ChatList";
import ChatBox from "../components/ChatBox";
import socket from "../api/socket";

const Chat = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    socket.connect();
    return () => socket.disconnect();
  }, []);

  return (
    <div className="container mt-3">
      <div className="row" style={{ height: "80vh" }}>
        <div className="col-4 border-end">
          <ChatList onSelectUser={setSelectedUser} />
        </div>
        <div className="col-8">
          {selectedUser ? (
            <ChatBox user={selectedUser} />
          ) : (
            <h5 className="text-center mt-5">Select a chat</h5>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;
