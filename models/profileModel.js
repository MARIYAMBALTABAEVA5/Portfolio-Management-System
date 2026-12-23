const profiles = [
  {
    id: 1,
    name: 'Alex Morgan',
    email: 'alex@example.com',
    professionalTitle: 'Backend Developer',
    biography: 'Builds reliable web APIs and enjoys clean architecture.'
  },
  {
    id: 2,
    name: 'Sam Lee',
    email: 'sam@example.com',
    professionalTitle: 'Full Stack Developer',
    biography: 'Creates accessible products from database to interface.'
  }
];

let nextId = 3;

const getAllProfiles = () => profiles;
const getProfileById = (id) => profiles.find((profile) => profile.id === Number(id));

const createProfile = (data) => {
  const profile = { id: nextId++, ...data };
  profiles.push(profile);
  return profile;
};

const updateProfile = (id, data) => {
  const index = profiles.findIndex((profile) => profile.id === Number(id));
  if (index === -1) return null;
  profiles[index] = { ...profiles[index], ...data, id: Number(id) };
  return profiles[index];
};

const deleteProfile = (id) => {
  const index = profiles.findIndex((profile) => profile.id === Number(id));
  if (index === -1) return null;
  return profiles.splice(index, 1)[0];
};

module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile };
