export async function getAllUser() {
    const data = await fetch("api/users/getAllUsers", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })

    if (!data.ok) {
        console.log(data.text());
        throw new Error("Failed to get all users.");
    }

    return data.json();
}

export async function getCurrentUser() {
    const data = await fetch("api/auth/getCrrentUser", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })

    if (!data.ok) {
        console.log(data.text());
        throw new Error("Failed to get current user.");
    }

    return data.json();
}

const handleDeleteCustomer = async (id: string) => {
    try {
        const res = await fetch(`/api/customer/${id}`, {
            method: "DELETE",
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message);
        }

        console.log(data.message);

    } catch (error) {
        console.error(error);
    }
};