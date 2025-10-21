document.addEventListener("DOMContentLoaded", function () {
  const btnAboutMe = document.getElementById("btn-aboutme");
  const divAboutme = document.getElementById("info");

  btnAboutMe.addEventListener("click", function () {
    if (divAboutme.classList.contains("hide")) {
      divAboutme.classList.remove("hide");
      btnAboutMe.textContent = "Show Less";
    } else {
      divAboutme.classList.add("hide");
      btnAboutMe.textContent = "About Me";
    }
  });
});