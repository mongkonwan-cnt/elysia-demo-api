const mockUsers = [
    { id: 1, username: 'user1', password: 'pass1' },
    { id: 2, username: 'user2', password: 'pass2' }
]

export const AuthService = {
    async signIn({ username, password }: { username: string; password: string }) {
        const user = mockUsers.find(u => u.username === username && u.password === password)
        if (user) {
            return {
                success: true,
                user: { id: user.id, username: user.username },
                token: 'mock-token-' + user.id
            }
        }
        return {
            success: false,
            message: 'Invalid credentials'
        }
    },

    async signOut(token: string) {
        const user = mockUsers.find(u => 'mock-token-' + u.id === token)
        if (user) {
            return { success: true, message: 'Signed out successfully' }
        }
        return { success: false, message: 'Invalid token' }
    }
}