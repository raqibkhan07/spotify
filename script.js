console.log('Let\'s write JavaScript');

async function main() {
    try {
        const response = await fetch("http://127.0.0.1:5500/song/");
        const text = await response.text();
        console.log(text);
        let div =document.createElement("div")
        div.innerHTML=response;
        let tds = div.getElementsByTagName("td")
        console.log(tds)
    } catch (error) {
        console.error('Fetch error:', error);
        
    }
}

main();

