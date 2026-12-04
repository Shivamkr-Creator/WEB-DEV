async function main() {
    let a = await fetch("D:\\WEB DEV\\4.Exercises & Projects\\ap.Spotify clone\\data.json", {
        method: "GET",
        headers: {
            'Authorization': 'Bearer YOUR_ACCESS_TOKEN'
        }
    });
    let data = await a.json();
    console.log(data); 
}

main();