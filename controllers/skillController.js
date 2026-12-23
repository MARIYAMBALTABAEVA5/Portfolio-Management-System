const Skill = require('../models/skillModel');

const getAllSkills = (req, res) => {
  const data = Skill.getAllSkills().filter((skill) =>
    !req.query.profileId || skill.profileId === Number(req.query.profileId)
  );
  res.status(200).json({ data, count: data.length });
};

const getSkillById = (req, res, next) => {
  const skill = Skill.getSkillById(req.params.id);
  if (!skill) return next({ status: 404, message: 'Skill not found' });
  res.status(200).json({ data: skill });
};

const createSkill = (req, res) => res.status(201).json({ data: Skill.createSkill(req.body) });

const updateSkill = (req, res, next) => {
  const skill = Skill.updateSkill(req.params.id, req.body);
  if (!skill) return next({ status: 404, message: 'Skill not found' });
  res.status(200).json({ data: skill });
};

const deleteSkill = (req, res, next) => {
  const skill = Skill.deleteSkill(req.params.id);
  if (!skill) return next({ status: 404, message: 'Skill not found' });
  res.status(200).json({ message: 'Skill deleted', data: skill });
};

module.exports = { getAllSkills, getSkillById, createSkill, updateSkill, deleteSkill };
