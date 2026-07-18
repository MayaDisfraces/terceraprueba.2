import axios from 'axios';
import { User } from '../types/User';
import { getStoredUsers, saveStoredUsers } from './storage';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const initializeApiUsers = async (): Promise<void> => {
  try {
    const existingUsers = getStoredUsers();
    
    // Check if we already have API users loaded. 
    // We can check if any user has ID starting with 'api-'
    const hasApiUsers = existingUsers.some(u => u.id.startsWith('api-'));
    
    if (hasApiUsers) {
      console.log('API users already initialized in LocalStorage.');
      return;
    }

    const response = await axios.get(API_URL);
    const apiUsers = response.data.slice(0, 3);

    const newUsersToRegister: User[] = apiUsers.map((u: any) => ({
      id: `api-${u.id}`,
      nombre: u.name,
      correo: u.email, // e.g. Sincere@april.biz
      contrasena: 'Inacap123',
      fechaNacimiento: '2000-01-01' // 01/01/2000
    }));

    // Filter out if by some chance the email is already in storage
    const usersToAdd = newUsersToRegister.filter(
      newUser => !existingUsers.some(existingUser => existingUser.correo.toLowerCase() === newUser.correo.toLowerCase())
    );

    if (usersToAdd.length > 0) {
      saveStoredUsers([...existingUsers, ...usersToAdd]);
      console.log(`Successfully registered ${usersToAdd.length} API users.`);
    }
  } catch (error) {
    console.error('Error fetching or registering API users:', error);
  }
};
