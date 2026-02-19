window.addEventListener("breeze-signed-in", (event) => {
  const eventData = event.detail;
  breezeSignIn(eventData);
});

// This function will be invoked by breeze after sign in
function breezeSignIn(payload) {
  try {
    merchantSignInCustomCode(payload.data);
  } catch (e) {
    console.error("Error in triggering merchants purchase script : ", e);
  }
}

// merchant script for `sign_in` will be pasted here
function merchantSignInCustomCode(params) {
  console.log("params >>", params);
}