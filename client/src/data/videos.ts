import { VideoItem } from './types';
import { CURATED_VIDEOS_BATCH_2 } from './videosBatch2';

function parseStartSeconds(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (/^\d+$/.test(trimmed)) {
    const val = Number(trimmed);
    return val > 0 ? val : undefined;
  }
  const match = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
  if (!match || (!match[1] && !match[2] && !match[3])) return undefined;
  const total =
    Number(match[1] ?? 0) * 3600 +
    Number(match[2] ?? 0) * 60 +
    Number(match[3] ?? 0);
  return total > 0 ? total : undefined;
}

export function parseYouTubeUrl(
  raw: string
): { youtubeId: string; startSec?: number } | null {
  const input = raw.trim();
  if (!input) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return { youtubeId: input };
  }

  let url: URL;
  try {
    url = new URL(input.startsWith('http') ? input : `https://${input}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  const startSec = parseStartSeconds(url.searchParams.get('t') ?? url.searchParams.get('start'));
  let candidateId: string | null = null;

  if (host === 'youtu.be') {
    candidateId = url.pathname.split('/').filter(Boolean)[0] ?? null;
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const parts = url.pathname.split('/').filter(Boolean);
    if (parts[0] === 'watch') {
      candidateId = url.searchParams.get('v');
    } else if (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') {
      candidateId = parts[1] ?? null;
    } else if (url.searchParams.get('v')) {
      candidateId = url.searchParams.get('v');
    }
  }

  if (!candidateId || !/^[a-zA-Z0-9_-]{11}$/.test(candidateId)) {
    return null;
  }

  return startSec ? { youtubeId: candidateId, startSec } : { youtubeId: candidateId };
}

export function youtubeWatchUrl(youtubeId: string, startSec?: number): string {
  return startSec
    ? `https://www.youtube.com/watch?v=${youtubeId}&t=${startSec}s`
    : `https://www.youtube.com/watch?v=${youtubeId}`;
}

export function youtubeEmbedUrl(youtubeId: string, startSec?: number): string {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0${
    startSec ? `&start=${startSec}` : ''
  }`;
}

/**
 * Curated ordered YouTube videos per module / rating tier.
 * Batch 1: Modules 0-4 (26 verified embeddable videos).
 */
export const CURATED_VIDEOS_BY_SCOPE: Record<string, VideoItem[]> = {
  'm0-cpp-zero': [
    {
      id: 'vid-m0-1',
      scopeId: 'm0-cpp-zero',
      order: 1,
      topic: 'Variables & Data Types',
      title: 'Variables and Basic Data Types in C++',
      channel: 'Bro Code',
      duration: '10:44',
      language: 'EN',
      youtubeId: '4psGUiKacPQ',
    },
    {
      id: 'vid-m0-2',
      scopeId: 'm0-cpp-zero',
      order: 2,
      topic: 'cin >> & cout <<',
      title: 'How to Accept User Input in C++',
      channel: 'Bro Code',
      duration: '5:31',
      language: 'EN',
      youtubeId: 'imiIhu9u670',
    },
    {
      id: 'vid-m0-3',
      scopeId: 'm0-cpp-zero',
      order: 3,
      topic: 'Conditionals (if / else)',
      title: 'If Statements in C++ Explained',
      channel: 'Bro Code',
      duration: '4:57',
      language: 'EN',
      youtubeId: 'kO3eEn_hgQc',
    },
    {
      id: 'vid-m0-4',
      scopeId: 'm0-cpp-zero',
      order: 4,
      topic: 'CP Basics, Operators & ASCII',
      title: 'C++ Basics for Competitive Programming - Part 1 (EP 2)',
      channel: 'Luv',
      duration: '20:23',
      language: 'HI',
      youtubeId: 'lHJcLLsre70',
    },
  ],
  'm1-loops-patterns': [
    {
      id: 'vid-m1-1',
      scopeId: 'm1-loops-patterns',
      order: 1,
      topic: 'Loops & Jump Statements',
      title: 'Conditions, Loops & Jump Statements in C++ (EP 4)',
      channel: 'Luv',
      duration: '27:45',
      language: 'HI',
      youtubeId: 'AxB78suyqr8',
    },
    {
      id: 'vid-m1-2',
      scopeId: 'm1-loops-patterns',
      order: 2,
      topic: 'Nested Loops & Grids',
      title: 'C++ Nested Loops Explained',
      channel: 'Bro Code',
      duration: '4:17',
      language: 'EN',
      youtubeId: 'TdtFtPHeyZE',
    },
    {
      id: 'vid-m1-3',
      scopeId: 'm1-loops-patterns',
      order: 3,
      topic: 'Digit Extraction (% 10, / 10)',
      title: 'Sum of Digits: Modulo 10 and Divide by 10',
      channel: 'Visual STEM Studio',
      duration: '3:48',
      language: 'EN',
      youtubeId: 'wstjKJPi-4M',
    },
    {
      id: 'vid-m1-4',
      scopeId: 'm1-loops-patterns',
      order: 4,
      topic: 'Binary Numbers & Bitwise Basics',
      title: 'Binary Numbers and Bits Basics for CP (EP 47)',
      channel: 'Luv',
      duration: '16:35',
      language: 'HI',
      youtubeId: 'DYwhXwGj1L4',
    },
    {
      id: 'vid-m1-5',
      scopeId: 'm1-loops-patterns',
      order: 5,
      topic: 'XOR Operator Tricks',
      title: 'Power of XOR Operator in Competitive Programming (EP 50)',
      channel: 'Luv',
      duration: '12:04',
      language: 'HI',
      youtubeId: 'SFOlkUnjtA4',
    },
  ],
  'm2-functions-complexity': [
    {
      id: 'vid-m2-1',
      scopeId: 'm2-functions-complexity',
      order: 1,
      topic: 'Functions & Pass by Reference (&)',
      title: 'Functions & C++ References (EP 7)',
      channel: 'Luv',
      duration: '24:04',
      language: 'HI',
      youtubeId: 'cMTFGOmYT9E',
    },
    {
      id: 'vid-m2-2',
      scopeId: 'm2-functions-complexity',
      order: 2,
      topic: 'Local vs Global Scope',
      title: 'C++ Variable Scope Explained',
      channel: 'Bro Code',
      duration: '4:22',
      language: 'EN',
      youtubeId: 'Q7ZFHAO-oxI',
    },
    {
      id: 'vid-m2-3',
      scopeId: 'm2-functions-complexity',
      order: 3,
      topic: 'Integer Overflow & 1LL',
      title: 'Overflow, Precision Errors & Calculation Order (EP 3)',
      channel: 'Luv',
      duration: '20:32',
      language: 'HI',
      youtubeId: '9S-b52CSCbQ',
    },
    {
      id: 'vid-m2-4',
      scopeId: 'm2-functions-complexity',
      order: 4,
      topic: 'Time Complexity & 10^8 Rule',
      title: 'Time Complexity Analysis and Constraints (EP 10)',
      channel: 'Luv',
      duration: '27:09',
      language: 'HI',
      youtubeId: 'M0tgJaQAo60',
    },
    {
      id: 'vid-m2-5',
      scopeId: 'm2-functions-complexity',
      order: 5,
      topic: 'Online Judge Verdicts (AC/WA/TLE)',
      title: 'Verdicts & Errors on Online Coding Websites Explained (EP 9)',
      channel: 'Luv',
      duration: '20:08',
      language: 'HI',
      youtubeId: 'BMc9hB4hvXU',
    },
  ],
  'm3-arrays-strings': [
    {
      id: 'vid-m3-1',
      scopeId: 'm3-arrays-strings',
      order: 1,
      topic: '1D/2D Arrays & Size Limits',
      title: 'Arrays and Size Limits for Local & Global Arrays (EP 6)',
      channel: 'Luv',
      duration: '16:25',
      language: 'HI',
      youtubeId: 'EEEa0u0ZQio',
    },
    {
      id: 'vid-m3-2',
      scopeId: 'm3-arrays-strings',
      order: 2,
      topic: 'std::string & getline',
      title: 'C++ Strings, Getline and Big Numbers for CP (EP 5)',
      channel: 'Luv',
      duration: '22:57',
      language: 'HI',
      youtubeId: 'abZEVCRYZP8',
    },
    {
      id: 'vid-m3-3',
      scopeId: 'm3-arrays-strings',
      order: 3,
      topic: 'Frequency Arrays & Hashing',
      title: 'Pre-Computation Techniques Basics & Hashing (EP 12)',
      channel: 'Luv',
      duration: '18:56',
      language: 'HI',
      youtubeId: 'efET3lxYCkM',
    },
    {
      id: 'vid-m3-4',
      scopeId: 'm3-arrays-strings',
      order: 4,
      topic: '1D & 2D Prefix Sums',
      title: 'Pre-Computation using Prefix Sum in 1D/2D Arrays (EP 13)',
      channel: 'Luv',
      duration: '24:16',
      language: 'HI',
      youtubeId: 'nZe7P674xZo',
    },
  ],
  'm4-stl-powerup': [
    {
      id: 'vid-m4-1',
      scopeId: 'm4-stl-powerup',
      order: 1,
      topic: 'C++ STL 10-Min Overview',
      title: 'C++ STL: Full Overview in 10 Minutes (EP 20)',
      channel: 'Luv',
      duration: '9:53',
      language: 'HI',
      youtubeId: 'R5BEcvTVZj0',
    },
    {
      id: 'vid-m4-2',
      scopeId: 'm4-stl-powerup',
      order: 2,
      topic: 'pair<A, B> & vector',
      title: 'Pairs and Vectors: C++ STL Tutorial (EP 21)',
      channel: 'Luv',
      duration: '21:09',
      language: 'HI',
      youtubeId: 'udExMlaR_nA',
    },
    {
      id: 'vid-m4-3',
      scopeId: 'm4-stl-powerup',
      order: 3,
      topic: 'std::sort in O(N log N)',
      title: 'Inbuilt Sort in C++ STL Tutorial (EP 33)',
      channel: 'Luv',
      duration: '7:29',
      language: 'HI',
      youtubeId: 'zI9wlhwMZpk',
    },
    {
      id: 'vid-m4-4',
      scopeId: 'm4-stl-powerup',
      order: 4,
      topic: 'std::map Counters',
      title: 'Everything about C++ STL Maps - Part 1 (EP 25)',
      channel: 'Luv',
      duration: '24:23',
      language: 'HI',
      youtubeId: 'gUrfXZ0hqoA',
    },
    {
      id: 'vid-m4-5',
      scopeId: 'm4-stl-powerup',
      order: 5,
      topic: 'unordered_map & multimap',
      title: 'C++ STL Maps - Part 2: Unordered Maps (EP 26)',
      channel: 'Luv',
      duration: '9:27',
      language: 'HI',
      youtubeId: 'okLflHtlCuk',
    },
    {
      id: 'vid-m4-6',
      scopeId: 'm4-stl-powerup',
      order: 6,
      topic: 'set, unordered_set & multiset',
      title: 'Set, Unordered Set & Multiset Tutorial (EP 27)',
      channel: 'Luv',
      duration: '18:04',
      language: 'HI',
      youtubeId: '7mx2BasNK0w',
    },
    {
      id: 'vid-m4-7',
      scopeId: 'm4-stl-powerup',
      order: 7,
      topic: 'priority_queue (Heaps)',
      title: 'Priority Queue | C++ STL Series',
      channel: 'Code Up with TWINS',
      duration: '12:43',
      language: 'HI',
      youtubeId: '3QN47CkejAk',
    },
    {
      id: 'vid-m4-8',
      scopeId: 'm4-stl-powerup',
      order: 8,
      topic: 'Fast CP I/O (sync_with_stdio)',
      title: 'Avoid TLE in Competitive Programming with Fast I/O',
      channel: 'codestorywithMIK',
      duration: '2:52',
      language: 'HI',
      youtubeId: 'naqWJZYpMUQ',
    },
  ],
  ...CURATED_VIDEOS_BATCH_2,
};

export function getCuratedVideosForScope(scopeId: string): VideoItem[] {
  return CURATED_VIDEOS_BY_SCOPE[scopeId] ?? [];
}
