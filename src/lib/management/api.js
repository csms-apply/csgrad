// /management 页面的接口封装。登录态走同源 cookie，权限全部由后端判断。
import { SITE_API_BASE } from '../positioning/api';

async function call(path, method = 'GET', body) {
  const r = await fetch(`${SITE_API_BASE}/api/management${path}`, {
    method,
    credentials: 'include',
    cache: 'no-store',
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(json.error || `HTTP ${r.status}`);
    err.status = r.status;
    throw err;
  }
  return json;
}

export const getMe = () => call('/me');
export const getCatalog = () => call('/catalog');
export const syncCatalog = (rows) => call('/catalog', 'PUT', { rows });
export const setCatalogDeadline = (id, deadlineOverride) => call(`/catalog/${id}`, 'PATCH', { deadlineOverride });
export const listStudents = () => call('/students');
export const inviteStudent = (email, name) => call('/students', 'POST', { email, name });
export const removeStudent = (id) => call(`/students/${id}`, 'DELETE');
export const getStudent = (id) => call(`/students/${id}`);
export const updateStudent = (id, patch) => call(`/students/${id}`, 'PATCH', patch);
export const addProgram = (studentId, body) => call(`/students/${studentId}/programs`, 'POST', body);
export const updateProgram = (id, patch) => call(`/programs/${id}`, 'PATCH', patch);
export const deleteProgram = (id) => call(`/programs/${id}`, 'DELETE');
export const getCredentials = (id) => call(`/programs/${id}/credentials`);
export const saveCredentials = (id, account, password) => call(`/programs/${id}/credentials`, 'PUT', { account, password });
export const getOverview = () => call('/overview');
