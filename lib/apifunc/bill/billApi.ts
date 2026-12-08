export async function createVehicle(parkingTime: string, fees: string, date: string){
    const data = await fetch("app/bill/createBill",{
        method: "POST",
        headers: {
            "Content-Type": "application/josn"
        },
        body : JSON.stringify({
            parkingTime,
            fees,
            date
        })
    });

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to create Bill.");
    }

    return data.json();
}

export async function getAllVehicle(){
    const data = await fetch("api/bill/getAllBills", {
        method: "GET",
        headers: {
            "Content-Type": "application/josn"
        }
    })

    if(!data.ok){
        console.log(data.text());
        throw new Error("Failed to get all Bills.");
    }

    return data.json();
}