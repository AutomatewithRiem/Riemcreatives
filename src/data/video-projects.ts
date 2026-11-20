export interface VideoProject {
  id: string
  title: string
  filename: string
  src: string
  collection?: string
  poster?: string
  duration?: number
  width?: number
  height?: number
  modifiedAt: string
  sizeBytes: number
}

export const videoFolderUrl = 'https://drive.google.com/drive/folders/1Dg8QljHFnKV5UFYUBW8d3cfxHh4Io1cl'

// The Drive file IDs also identify each project's player and original file.
export const videoProjects: VideoProject[] = [
  {
    id: '1uvjGuk7A8mStTjU2kGT3xFY2qy6KF9JW',
    title: 'Claymation Ads',
    filename: 'Claymation Ads.mp4',
    src: '/videos/1uvjGuk7A8mStTjU2kGT3xFY2qy6KF9JW.mp4',
    duration: 10.866667,
    width: 4320,
    height: 7680,
    collection: 'Ads',
    poster: '/video-posters/1uvjGuk7A8mStTjU2kGT3xFY2qy6KF9JW.jpg',
    modifiedAt: '2026-11-16T23:02:46.563Z',
    sizeBytes: 71862281,
  },
  {
    id: '1KHINb2j8f-YMGmesYewwU0GX_zAOyPQ-',
    title: 'JISULIFE UGC Ads',
    filename: 'JISULIFE UGC ADS.mp4',
    src: '/videos/1KHINb2j8f-YMGmesYewwU0GX_zAOyPQ-.mp4',
    duration: 24.0,
    width: 4320,
    height: 7680,
    collection: 'Ads',
    poster: '/video-posters/1KHINb2j8f-YMGmesYewwU0GX_zAOyPQ-.jpg',
    modifiedAt: '2026-11-18T13:09:27.913Z',
    sizeBytes: 178178516,
  },
  {
    id: '1QfUnVuINSnlJdN7yGosmeeuARzBbAbRd',
    title: 'Money Heist',
    filename: 'Money Heist FINAL.mp4',
    src: '/videos/1QfUnVuINSnlJdN7yGosmeeuARzBbAbRd.mp4',
    duration: 31.0,
    width: 4320,
    height: 7680,
    collection: 'Creative films',
    poster: '/video-posters/1QfUnVuINSnlJdN7yGosmeeuARzBbAbRd.jpg',
    modifiedAt: '2026-11-19T17:14:49.688Z',
    sizeBytes: 202416784,
  },
  {
    id: '1dEA07kwgU1bFQfWYhK9nkP1fXSseuWdV',
    title: 'UGC Ads Walkthrough',
    filename: 'UGC ADS WALKTHROUGH.mp4',
    src: '/videos/1dEA07kwgU1bFQfWYhK9nkP1fXSseuWdV.mp4',
    duration: 267.333333,
    width: 6640,
    height: 4320,
    collection: 'Walkthroughs',
    poster: '/video-posters/1dEA07kwgU1bFQfWYhK9nkP1fXSseuWdV.jpg',
    modifiedAt: '2026-11-18T13:09:55.212Z',
    sizeBytes: 691072056,
  },
  {
    id: '1YKU4Ya-DR_2CqtEv0u9Z6uvnFx6fKDoz',
    title: 'Walkthrough',
    filename: 'Walkthrough.mp4',
    src: '/videos/1YKU4Ya-DR_2CqtEv0u9Z6uvnFx6fKDoz.mp4',
    duration: 56.875,
    width: 1080,
    height: 1920,
    collection: 'Walkthroughs',
    poster: '/video-posters/1YKU4Ya-DR_2CqtEv0u9Z6uvnFx6fKDoz.jpg',
    modifiedAt: '2026-11-18T14:21:07.692Z',
    sizeBytes: 12514895,
  },
]
