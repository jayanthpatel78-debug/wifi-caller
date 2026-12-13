const randomId = 'user-' + Math.floor(1000 + Math.random() * 9000);
const peer = new Peer(randomId);

let currentCall = null;
let localStream = null;

peer.on('open', (id) => {
  document.getElementById('my-id').innerText = id;
});

peer.on('call', (call) => {
  document.getElementById('status').innerText = "Incoming call... Connecting...";
  
  navigator.mediaDevices.getUserMedia({ audio: true, video: false })
    .then((stream) => {
      localStream = stream;
      call.answer(stream);
      setupCallEvents(call);
    })
    .catch((err) => {
      alert("Microphone access denied: " + err);
    });
});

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
