function fetchData(url, callback) {
    setTimeout(() => {
        console.log(url);
        // callback()
        logger()
    }, 1000);
}

fetchData("test.com", logger)

function logger() {
    console.log("log created");

}