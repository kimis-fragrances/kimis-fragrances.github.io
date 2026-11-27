import { handleAuth, handleRefresh, handlePreflight } from './_auth.js';
export const onRequestGet = (c) => handleAuth(c.request, c.env);
export const onRequestPost = (c) => handleRefresh(c.request, c.env);
export const onRequestOptions = (c) => handlePreflight(c.request, c.env);
