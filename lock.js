document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        alert("You cannot switch tabs during the session!");
        // Optionally: logout the user
        window.location.href = "/logout.html";
    }
});
