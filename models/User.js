const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 80
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['student', 'coach', 'admin'],
      default: 'student'
    },
    gamertag: {
      type: String,
      required: [true, 'Gamertag is required'],
      trim: true,
      maxlength: 32
    },
    primaryGame: {
      type: String,
      enum: [
        'BGMI',
        'Free Fire MAX',
        'Clash of Clans',
        'Call of Duty: Mobile',
        'Mobile Legends',
        'Pokemon UNITE',
        'VALORANT',
        'Counter-Strike 2',
        'League of Legends',
        'Rocket League',
        'Dota 2',
        'EA Sports FC',
        'Cross-Title'
      ],
      default: 'BGMI'
    },
    rank: {
      type: String,
      trim: true,
      default: 'Unranked'
    },
    teamRole: {
      type: String,
      trim: true,
      default: 'Flex'
    },
    cohort: {
      type: String,
      trim: true,
      default: '2027 Spring Cohort'
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    },
    specialty: {
      type: String,
      trim: true,
      default: ''
    },
    credentials: {
      type: [String],
      default: []
    },
    featuredCoach: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeJSON = function toSafeJSON() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    gamertag: this.gamertag,
    primaryGame: this.primaryGame,
    rank: this.rank,
    teamRole: this.teamRole,
    cohort: this.cohort,
    bio: this.bio,
    specialty: this.specialty,
    credentials: this.credentials,
    featuredCoach: this.featuredCoach,
    createdAt: this.createdAt
  };
};

module.exports = mongoose.model('User', userSchema);
