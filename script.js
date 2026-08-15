function focusFunction() {
    console.log("Focus event triggered");
}

function blurFunction() {
    console.log("Blur event triggered");
}

function mouseoverFunction() {
    console.log("Mouseover event triggered");
}

function mouseleaveFunction() {
    console.log("Mouseleave event triggered");
}

function addTabIndex() {

    console.log("Page loaded - adding tabindex");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {

        console.log("Processing figure " + i);

        figures[i].setAttribute("tabindex", "0");

        figures[i].addEventListener("focus", focusFunction);

        figures[i].addEventListener("blur", blurFunction);

        figures[i].addEventListener("mouseover", mouseoverFunction);

        figures[i].addEventListener("mouseleave", mouseleaveFunction);
    }
}

window.onload = addTabIndex;