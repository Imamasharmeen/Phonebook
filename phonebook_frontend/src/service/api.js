import axios from 'axios';

const baseUrl = '/api/persons';

const getAll = async () => {
  try {
    const response = await axios.get(baseUrl);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch persons:', error.message || error);
    throw error;
  }
};

const create = async (newPerson) => {
  try {
    const response = await axios.post(baseUrl, newPerson);
    return response.data;
  } catch (error) {
    console.error('Failed to create person:', error.message || error);
    throw error;
  }
};

const remove = async (id) => {
  try {
    return await axios.delete(`${baseUrl}/${id}`);
  } catch (error) {
    console.error(`Failed to delete person ${id}:`, error.message || error);
    throw error;
  }
};

const update = async (id, newPerson) => {
  try {
    const response = await axios.put(`${baseUrl}/${id}`, newPerson);
    return response.data;
  } catch (error) {
    console.error(`Failed to update person ${id}:`, error.message || error);
    throw error;
  }
};

export default {
  getAll,
  create,
  remove,
  update
};