import { handleAuth } from '../_auth.js';
export const onRequestGet = (c) => handleAuth(c.request, c.env);
