const Profile = require('../models/profileModel');

const getAllProfiles = (_req, res) => {
  const data = Profile.getAllProfiles();
  res.status(200).json({ data, count: data.length });
};

const getProfileById = (req, res, next) => {
  const profile = Profile.getProfileById(req.params.id);
  if (!profile) return next({ status: 404, message: 'Profile not found' });
  res.status(200).json({ data: profile });
};

const createProfile = (req, res) => {
  const profile = Profile.createProfile(req.body);
  res.status(201).json({ data: profile });
};

const updateProfile = (req, res, next) => {
  const profile = Profile.updateProfile(req.params.id, req.body);
  if (!profile) return next({ status: 404, message: 'Profile not found' });
  res.status(200).json({ data: profile });
};

const deleteProfile = (req, res, next) => {
  const profile = Profile.deleteProfile(req.params.id);
  if (!profile) return next({ status: 404, message: 'Profile not found' });
  res.status(200).json({ message: 'Profile deleted', data: profile });
};

module.exports = { getAllProfiles, getProfileById, createProfile, updateProfile, deleteProfile };
