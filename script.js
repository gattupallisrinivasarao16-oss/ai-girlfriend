async function reply() {
  const msg = document.getElementById("msg").value;

  if (msg.trim() === "") {
    document.getElementById("reply").innerHTML = "🥺 ముందు మెసేజ్ టైప్ చేయి.";
    return;
  }

  document.getElementById("reply").innerHTML =
    "❤️ హాయ్! నువ్వు చెప్పింది: " + msg;
}
