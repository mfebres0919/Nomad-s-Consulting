// Sends visitors from the old preview address to the live site,
// keeping the page they asked for: /Nomad-s-Consulting/privacy-policy/ -> anomadsconsulting.com/privacy-policy/
(function () {
    var path = location.pathname.replace(/^\/Nomad-s-Consulting/i, "") || "/";
    location.replace("https://anomadsconsulting.com" + path + location.search + location.hash);
})();
