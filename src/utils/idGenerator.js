/**
 * Dynamic ID Generator Utility
 * Replaces all hardcoded strings with dynamically generated, unique, prefix-structured IDs.
 */

export function generateId(prefix = 'id') {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 7);
  return `${prefix}_${timestamp}${randomStr}`;
}

export function createInitialProfile() {
  return {
    id: '24bda70028n',
    name: 'Ramyak Singla',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    isVerified: true,
    handles: {
      twitter: '@ramyak_singla',
      linkedin: 'ramyak-singla',
      instagram: 'ramyak.singla',
      facebook: 'RamyakSingla',
      threads: 'ramyak_singla'
    }
  };
}

export function createInitialPostConfig() {
  return {
    postId: generateId('post'),
    campaignId: generateId('cmp'),
    tags: ['BuildInPublic', 'ReactJS', 'WebDev']
  };
}
