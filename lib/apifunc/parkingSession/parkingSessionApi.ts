export async function crateParkingSession(vehicleId: string, slotId: string){
    const data = await fetch("api/parkingSesion/createParkingSession", {
        method: "POST",
        headers: {
            "Content-Tyep": "application/json"
        },
        body: JSON.stringify({
            vehicleId,
            slotId
        })
    });

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to create parking session.");
    }

    return data.json();
}

export async function getAllParkingSession(){
    const data = await fetch("api/parkingSession/getAllParkingSession", {
        method: "GET",
        headers: {
            "Content-Type": "application/josn"
        }
    })

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to get all Parking Session.");
    }

    return data.json();
}