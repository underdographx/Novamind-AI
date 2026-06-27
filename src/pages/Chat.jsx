import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

function Chat() {
  return (
    <>
      <Navbar />

      <div className="flex h-[90vh]">
        <Sidebar />
        <ChatBox />
      </div>
    </>
  );
}

export default Chat;