export const checkEmailValid = (email: string) => {
    return email.includes('@') && email.includes('.');
}