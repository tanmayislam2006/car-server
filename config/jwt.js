import * as jose from 'jose-cjs';

let jwks;

export const getJWKS = () => {
    if (!process.env.CLIENT_URL) {
        throw new Error("CLIENT_URL is required to verify tokens");
    }

    if (!jwks) {
        jwks = jose.createRemoteJWKSet(
            new URL(`${process.env.CLIENT_URL}/api/auth/jwks`)
        );
    }

    return jwks;
};
