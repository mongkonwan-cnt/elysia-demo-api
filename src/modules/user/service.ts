const mockUsers = [
    { id: 1, username: 'user1' },
    { id: 2, username: 'user2' }
]

export const UserService = {
    getAll() {
        return mockUsers
    },

    getById(id: number) {
        return mockUsers.find(u => u.id === id) || null
    }
}
