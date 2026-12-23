const Profile = require('../models/profileModel');

const validateSkill = (req, res, next) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: { message: 'Request body must be a JSON object' } });
  }

  if (req.method === 'PUT' && !Object.keys(body).length) {
    return res.status(400).json({ error: { message: 'Provide at least one field to update' } });
  }

  if (body.name !== undefined && (typeof body.name !== 'string' || !body.name.trim())) {
    return res.status(400).json({ error: { message: 'Skill name must be a non-empty string' } });
  }
  if (body.level !== undefined && (typeof body.level !== 'string' || !body.level.trim())) {
    return res.status(400).json({ error: { message: 'Skill level must be a non-empty string' } });
  }
  if (req.method === 'POST' && (body.name === undefined || body.level === undefined)) {
    return res.status(400).json({ error: { message: 'Skill requires name, level, and numeric profileId' } });
  }
  if (body.profileId !== undefined) {
    const profileId = Number(body.profileId);
    if (!Number.isInteger(profileId) || !Profile.getProfileById(profileId)) {
      return res.status(400).json({ error: { message: 'profileId must reference an existing profile' } });
    }
  } else if (req.method === 'POST') {
    return res.status(400).json({ error: { message: 'Skill requires name, level, and numeric profileId' } });
  }

  next();
};

module.exports = validateSkill;
