export default class DataFetcher {
    async getUser(id) {
        try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch user with id ${id}`);
        }
        const user = await response.json();
        return user;
        } catch (error) {
        console.error("Error fetching user:", error.message);
        return null;
        }
    }
}