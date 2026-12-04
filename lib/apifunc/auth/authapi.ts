export async function registerUser(name: string, email: string, phone: string, password: string) {
    const data = await fetch("api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            phone,
            password
        })
    })

    if (!data.ok) {
        console.log(data.text());
        throw new Error("Failed to register User.");
    }

    return data.json();
}