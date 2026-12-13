// Shared by Login and Register: email must end with ac.bd (e.g. student@iiuc.ac.bd).
export function isAcBdEmail(email) {
  const e = email.trim().toLowerCase()
  return /^[^\s@]+@([^\s@]+\.)?ac\.bd$/.test(e)
}
