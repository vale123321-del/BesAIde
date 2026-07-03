let capturedImageDataUrl = null;

const questionInput = document.getElementById("questionInput");
const askButton = document.getElementById("askButton");
const statusText = document.getElementById("status");
const canvas = document.getElementById("screenCanvas");
const ctx = canvas.getContext("2d");
const viewer = document.getElementById("viewer");
const emptyState = document.getElementById("emptyState");

askButton.addEventListener("click", askBesAIde);

async function askBesAIde() {
  try {
    askButton.disabled = true;
    askButton.textContent = "One moment...";
    statusText.textContent = "Let's take a look together...";

    await new Promise(resolve => setTimeout(resolve, 450));
    await takeALook();

    statusText.textContent = "I’m finding the next step...";

    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        imageDataUrl: capturedImageDataUrl,
        question: questionInput.value
      })
    });

    const result = await response.json();

    redrawImage(() => {
      drawMarker(result);
    });

    statusText.textContent = result.reason || "I found something.";
  } catch (error) {
    console.error(error);
    statusText.textContent = "I couldn't look with you this time.";
  } finally {
    askButton.disabled = false;
    askButton.textContent = "Guide me";
  }
}

async function takeALook() {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: true,
    audio: false
  });

  const video = document.createElement("video");
  video.srcObject = stream;

  await video.play();

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  capturedImageDataUrl = canvas.toDataURL("image/png");

  stream.getTracks().forEach(track => track.stop());

  viewer.classList.remove("hidden");
  emptyState.classList.add("hidden");
}

function redrawImage(callback) {
  const image = new Image();

  image.onload = () => {
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    callback();
  };

  image.src = capturedImageDataUrl;
}

function drawMarker(result) {
  const x = result.x || canvas.width / 2;
  const y = result.y || canvas.height / 2;
  const radius = result.radius || 55;
  const label = result.label || "Here";

  ctx.strokeStyle = "#ff435a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#ff435a";
  ctx.font = "bold 32px Arial";
  ctx.fillText(label, x + radius + 18, y + 10);
}