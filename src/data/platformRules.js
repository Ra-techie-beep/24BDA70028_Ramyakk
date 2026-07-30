export const PLATFORMS = {
  twitter: {
    id: 'twitter',
    name: 'Twitter / X',
    shortName: 'X',
    iconName: 'Twitter',
    color: '#1D9BF0',
    bgColor: 'rgba(29, 155, 240, 0.1)',
    borderColor: '#1D9BF0',
    maxChars: 280,
    warnChars: 260,
    maxMedia: 4,
    recommendedHashtags: 3,
    requiresMedia: false,
    handlePrefix: '@',
    defaultHandle: '@username',
    description: 'Concise updates, real-time thoughts & trending topics.'
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    shortName: 'LinkedIn',
    iconName: 'Linkedin',
    color: '#0A66C2',
    bgColor: 'rgba(10, 102, 194, 0.1)',
    borderColor: '#0A66C2',
    maxChars: 3000,
    warnChars: 2800,
    maxMedia: 9,
    recommendedHashtags: 5,
    requiresMedia: false,
    handlePrefix: '@',
    defaultHandle: 'Your Name, Title',
    description: 'Professional insights, industry news & career updates.'
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    shortName: 'Instagram',
    iconName: 'Instagram',
    color: '#E4405F',
    bgColor: 'rgba(228, 64, 95, 0.1)',
    borderColor: '#E4405F',
    maxChars: 2200,
    warnChars: 2000,
    maxMedia: 10,
    maxHashtags: 30,
    requiresMedia: true,
    handlePrefix: '@',
    defaultHandle: 'insta_creator',
    description: 'Visual stories, photos, reels & aesthetic captions.'
  },
  facebook: {
    id: 'facebook',
    name: 'Facebook',
    shortName: 'Facebook',
    iconName: 'Facebook',
    color: '#1877F2',
    bgColor: 'rgba(24, 119, 242, 0.1)',
    borderColor: '#1877F2',
    maxChars: 63206,
    warnChars: 60000,
    maxMedia: 10,
    recommendedHashtags: 5,
    requiresMedia: false,
    handlePrefix: '@',
    defaultHandle: 'Your Page Name',
    description: 'Community updates, long-form posts & multimedia sharing.'
  },
  threads: {
    id: 'threads',
    name: 'Threads',
    shortName: 'Threads',
    iconName: 'AtSign',
    color: '#000000',
    darkColor: '#FFFFFF',
    bgColor: 'rgba(15, 15, 15, 0.1)',
    borderColor: '#333333',
    maxChars: 500,
    warnChars: 450,
    maxMedia: 4,
    recommendedHashtags: 5,
    requiresMedia: false,
    handlePrefix: '@',
    defaultHandle: 'threads_user',
    description: 'Casual text conversations, quick thoughts & replies.'
  }
};

export const extractHashtags = (text = '') => {
  const matches = text.match(/#[a-zA-Z0-9_]+/g);
  return matches ? matches : [];
};

export const extractMentions = (text = '') => {
  const matches = text.match(/@[a-zA-Z0-9_]+/g);
  return matches ? matches : [];
};

export const extractLinks = (text = '') => {
  const matches = text.match(/https?:\/\/[^\s]+/g);
  return matches ? matches : [];
};

export const validatePost = (platformId, text = '', mediaList = []) => {
  const platform = PLATFORMS[platformId];
  if (!platform) return { isValid: true, errors: [], warnings: [] };

  const errors = [];
  const warnings = [];
  const charCount = text.length;
  const hashtags = extractHashtags(text);
  const mediaCount = mediaList.length;

  // Character limits
  if (charCount > platform.maxChars) {
    errors.push({
      type: 'char_limit',
      message: `Exceeds max length by ${charCount - platform.maxChars} characters (${charCount}/${platform.maxChars}).`
    });
  } else if (charCount >= platform.warnChars) {
    warnings.push({
      type: 'char_warning',
      message: `Approaching character limit (${charCount}/${platform.maxChars}).`
    });
  }

  // Media requirements & constraints
  if (platform.requiresMedia && mediaCount === 0) {
    errors.push({
      type: 'media_required',
      message: `${platform.name} requires at least 1 photo or video.`
    });
  }

  if (mediaCount > platform.maxMedia) {
    errors.push({
      type: 'media_limit',
      message: `Exceeds max media limit of ${platform.maxMedia} (Currently ${mediaCount}).`
    });
  }

  // Hashtag rules
  if (platform.maxHashtags && hashtags.length > platform.maxHashtags) {
    errors.push({
      type: 'hashtag_limit',
      message: `Exceeds max ${platform.maxHashtags} hashtags (Currently ${hashtags.length}).`
    });
  } else if (platform.recommendedHashtags && hashtags.length > platform.recommendedHashtags * 2) {
    warnings.push({
      type: 'hashtag_warning',
      message: `High hashtag count (${hashtags.length}). Recommended for ${platform.shortName} is ~${platform.recommendedHashtags}.`
    });
  }

  // Empty post check
  if (charCount === 0 && mediaCount === 0) {
    errors.push({
      type: 'empty_content',
      message: 'Post cannot be completely empty.'
    });
  }

  return {
    isValid: errors.length === 0,
    hasWarnings: warnings.length > 0,
    errors,
    warnings,
    stats: {
      charCount,
      remainingChars: platform.maxChars - charCount,
      percentage: Math.min(100, Math.round((charCount / platform.maxChars) * 100)),
      hashtagCount: hashtags.length,
      mediaCount
    }
  };
};
