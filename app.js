const $btns = document.querySelectorAll(".btn");
const $body = document.querySelector("body");

for (let i = 0; i < $btns.length; i++) {
	$btns[i].addEventListener("click", () => {
		$btns[i].style.backgroundColor = "red";
		$btns[i].style.animation = "clignoteRouge 0.01s ease-in-out 9999";
		$btns[i].style.border = "none";
	});
	$btns[i].addEventListener("contextmenu", (e) => {
		e.preventDefault();
		$btns[i].style.backgroundColor = "green";
		$btns[i].style.animation = "clignoteRouge 0.01s ease-in-out 9999";
		$btns[i].style.border = "none";
	});
}
$body.addEventListener("click", () => {
	$body.style.animation = "clignoteRouge 0.01s ease-in-out 9999";
});
