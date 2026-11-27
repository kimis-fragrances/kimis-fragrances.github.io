import { handleCallback } from '../_auth.js';
export const onRequestGet = (c) => handleCallback(c.request, c.env);
