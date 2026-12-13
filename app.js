// Create a random short ID (e.g., user-4821)
const randomId = 'user-' + Math.floor(1000 + Math.random() * 9000);
const peer = new Peer(randomId);

let currentCall = null;
let localStream = null;

// 1. Display your Call ID once connected to the server
peer.on('open', (id) => {
  document.getElementById('my-id').innerText = id;
});

// 2. Handle Incoming Calls automatically
peer.on('call', (call) => {
  document.getElementById('status').innerText = "Incoming call... Connecting...";
  
  navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then((stream) => {
      localStream = stream;
      call.answer(stream); // Answer the call with your mic audio
      setupCallEvents(call);
    })
    .catch((err) => {
      alert("Microphone access denied: " + err);
    });
});

// 3. Function to Start an Outgoing Call
function startCall() {
  const friendId = document.getElementById('peer-id-input').value.trim();
  if (!friendId) {
    alert("Please enter your friend's Call ID first!");
    return;
  }

  document.getElementById('status').innerText = "Calling " + friendId + "...";

  navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then((stream) => {
      localStream = stream;
      const call = peer.call(friendId, stream);
      setupCallEvents(call);
    })
    .catch((err) => {
      alert("Microphone access denied: " + err);
    });
}

// 4. Play the other person's audio when connected
function setupCallEvents(call) {
  currentCall = call;

  call.on('stream', (remoteStream) => {
    document.getElementById('status').innerText = "Connected! Talking over Wi-Fi...";
    const audioElement = document.getElementById('remote-audio');
    audioElement.srcObject = remoteStream;
  });

  call.on('close', () => {
    resetUI();
  });
}

// 5. Hang Up Call
function endCall() {
  if (currentCall) {
    currentCall.close();
  }
  resetUI();
}

function resetUI() {
  document.getElementById('status').innerText = "Call Ended";
  if (localStream) {
    localStream.getTracks().forEach(track => track.stop());
  }
  currentCall = null;
}
