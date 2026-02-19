// lib/api/challenges.js

export async function fetchChallenges() {
  const res = await fetch('/api/challenges', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Failed to fetch challenges');
  }

  return result.challenges || result;
}

export async function fetchLeaderboard() {
  const res = await fetch('/api/leaderboard', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Failed to fetch leaderboard');
  }

  return result.leaderboard || result;
}

export async function submitFlag(data) {
  const res = await fetch('/api/challenges/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Invalid flag');
  }

  return result;
}

export async function fetchUserStats() {
  const res = await fetch('/api/user/stats', {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    },
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Failed to fetch stats');
  }

  return result;
}