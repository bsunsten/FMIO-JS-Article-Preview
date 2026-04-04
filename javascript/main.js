function toggleshare() {
    const x = document.getElementById("share-mobile");
    const btn = document.getElementById("btn-icon")
    btn.classList.toggle("active");
    if (btn.classList.contains("active")) {
        x.style.visibility = "visible";
        x.style.opacity = 1;
    } else {
        x.style.visibility = "hidden";
        x.style.opacity = 0;

    }
}