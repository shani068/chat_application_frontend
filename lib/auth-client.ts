import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: "http://localhost:8000",
    fetchOptions: {
        credentials: "include",
    },
    plugins: [
        inferAdditionalFields({
            user: {
                location: {
                    type: 'string',
                },
                bio: {
                    type: 'string',
                },
                username: {
                    type: 'string',
                }
            }
        }),
    ],
})