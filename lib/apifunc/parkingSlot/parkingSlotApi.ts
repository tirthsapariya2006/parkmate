export async function createParkingSlot(name: string, vehicleType: string){
    const data = await fetch("api/parkingSlot/createParingSlot",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            vehicleType
        })
    });

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to create Parking Slot.");
    }

    return data.json();
}

export async function getAllParkingSlot(){
    const data = await fetch("api/parkingSlot/createAllParkingSlot", {
        method: "GET",
        headers: {
            "Content-Type": "application.json"
        }
    });

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to get all Parking Slot.");
    }

    return data.json();
}