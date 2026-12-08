export async function createVehicle(vehicleType: string, vehicleNumber: string){
    const data = await fetch("app/vehicles/createVehicle",{
        method: "POST",
        headers: {
            "Content-Type": "application/josn"
        },
        body : JSON.stringify({
            vehicleType,
            vehicleNumber
        })
    });

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to Insert Vehicle.");
    }

    return data.json();
}

export async function getAllVehicle(){
    const data = await fetch("api/vehicle/getAllVehicles", {
        method: "GET",
        headers: {
            "Content-Type": "application/josn"
        }
    })

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to get all Vehicles.");
    }

    return data.json();
}