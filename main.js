const headerElement = document.querySelector("header");
document.querySelector("#clickBar").addEventListener("click", () => {
  headerElement.style.height =
    headerElement.style.height === "12vh" ? " fit-content" : "12vh";
});
