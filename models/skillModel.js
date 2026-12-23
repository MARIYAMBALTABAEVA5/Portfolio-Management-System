const skills = [
  { id: 1, profileId: 1, name: 'Node.js', level: 'Advanced' },
  { id: 2, profileId: 1, name: 'Express.js', level: 'Intermediate' },
  { id: 3, profileId: 2, name: 'JavaScript', level: 'Advanced' }
];

let nextId = 4;

const getAllSkills = () => skills;
const getSkillById = (id) => skills.find((skill) => skill.id === Number(id));

const createSkill = (data) => {
  const skill = { id: nextId++, ...data, profileId: Number(data.profileId) };
  skills.push(skill);
  return skill;
};

const updateSkill = (id, data) => {
  const index = skills.findIndex((skill) => skill.id === Number(id));
  if (index === -1) return null;
  skills[index] = {
    ...skills[index],
    ...data,
    id: Number(id),
    profileId: data.profileId === undefined ? skills[index].profileId : Number(data.profileId)
  };
  return skills[index];
};

const deleteSkill = (id) => {
  const index = skills.findIndex((skill) => skill.id === Number(id));
  if (index === -1) return null;
  return skills.splice(index, 1)[0];
};

module.exports = { getAllSkills, getSkillById, createSkill, updateSkill, deleteSkill };
