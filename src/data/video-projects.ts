export interface VideoProject {
  id: string
  title: string
  driveFileId?: string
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

// Local video IDs identify players; Drive imports also retain their original file IDs.
export const videoProjects: VideoProject[] = [
{
  "id": "flying-park-angle2",
  "title": "Flying Park — Angle 2",
  "filename": "flying-park-angle2.mp4",
  "src": "/videos/flying-park-angle2.mp4",
  "collection": "Ads",
  "poster": "/video-posters/flying-park-angle2.jpg",
  "duration": 32.293833,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-08T19:17:31.182463+00:00",
  "sizeBytes": 11347487
},
{
  "id": "flying-park-ai-ugc",
  "title": "Flying Park — AI UGC Ad",
  "filename": "flying-park-a02-edit-v3.mp4",
  "src": "/videos/flying-park-ai-ugc.mp4",
  "collection": "Ads",
  "poster": "/video-posters/flying-park-ai-ugc.jpg",
  "duration": 28.666667,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-08T07:30:37.641506+00:00",
  "sizeBytes": 8911043
},
{
  "id": "pure-form-entrance-cut",
  "title": "Pure Form Creatine — Entrance Cut",
  "filename": "pure-form-entrance-cut.mp4",
  "src": "/videos/pure-form-entrance-cut.mp4",
  "collection": "Ads",
  "poster": "/video-posters/pure-form-entrance-cut.jpg",
  "duration": 41.791667,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-04T21:24:40.259456+00:00",
  "sizeBytes": 7555450
},
{
  "id": "cali-break-the-surface",
  "title": "Cali — Break the Surface",
  "filename": "cali-break-the-surface-lewis-animated-15s.mp4",
  "src": "/videos/cali-break-the-surface.mp4",
  "collection": "Ads",
  "poster": "/video-posters/cali-break-the-surface.jpg",
  "duration": 15,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-04T18:15:33.956877+00:00",
  "sizeBytes": 11103776
},
{
  "id": "daily-plus",
  "title": "Daily Plus — 3D Animated Ad",
  "filename": "Daily Plus - Finished Ad.mp4",
  "src": "/videos/daily-plus.mp4",
  "collection": "Ads",
  "poster": "/video-posters/daily-plus.jpg",
  "duration": 61.333334,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-03T08:36:27.347094+00:00",
  "sizeBytes": 11060889
},
{
  "id": "pure-form-creatine-skeleton-3d",
  "title": "Pure Form Creatine \u2014 Skeleton 3D Ad",
  "filename": "HyperFrames Edit_2026-12-01_16-32-08.mp4",
  "src": "/videos/pure-form-creatine-skeleton-3d.mp4",
  "collection": "Ads",
  "poster": "/video-posters/pure-form-creatine-skeleton-3d.jpg",
  "duration": 60,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-12-02T03:24:37.595016+00:00",
  "sizeBytes": 13923200
},
{
  "id": "betterblend-hook-1",
  "title": "BetterBlend — Hook 1",
  "filename": "BetterBlend - Hook 1.mp4",
  "src": "/videos/betterblend-hook-1.mp4",
  "collection": "Ads",
  "poster": "/video-posters/betterblend-hook-1.jpg",
  "duration": 60.0,
  "width": 1080,
  "height": 1920,
  "modifiedAt": "2026-11-27T18:25:25.396234+00:00",
  "sizeBytes": 11856470
},
{
  "id": "betterblend-hook-2",
  "title": "BetterBlend — Hook 2",
  "filename": "BetterBlend - Hook 2.mp4",
  "src": "/videos/betterblend-hook-2.mp4",
  "collection": "Ads",
  "poster": "/video-posters/betterblend-hook-2.jpg",
  "duration": 59.2,
  "width": 1080,
  "height": 1920,
  "modifiedAt": "2026-11-27T18:37:31.360456+00:00",
  "sizeBytes": 13879707
},
{
  "id": "betterblend-hook-3",
  "title": "BetterBlend — Hook 3",
  "filename": "BetterBlend - Hook 3.mp4",
  "src": "/videos/betterblend-hook-3.mp4",
  "collection": "Ads",
  "poster": "/video-posters/betterblend-hook-3.jpg",
  "duration": 62.6,
  "width": 1080,
  "height": 1920,
  "modifiedAt": "2026-11-27T18:37:36.110652+00:00",
  "sizeBytes": 13232627
},
{
  "id": "olivenzauber-claymation",
  "title": "OlivenZauber Claymation",
  "filename": "OlivenZauber_Claymation_16x9_Lumapay.mp4",
  "src": "/videos/olivenzauber-claymation.mp4",
  "collection": "Ads",
  "poster": "/video-posters/olivenzauber-claymation.jpg",
  "duration": 14.0,
  "width": 1280,
  "height": 720,
  "modifiedAt": "2026-11-24T10:12:34.218032+00:00",
  "sizeBytes": 838831
},
{
  "id": "ad1",
  "title": "AD1",
  "filename": "AD1.mp4",
  "src": "/videos/ad1.mp4",
  "collection": "Ads",
  "poster": "/video-posters/ad1.jpg",
  "duration": 81.9,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-11-23T14:20:35.010770+00:00",
  "sizeBytes": 10763681
},
{
  "id": "ad3",
  "title": "AD3",
  "filename": "AD3.mp4",
  "src": "/videos/ad3.mp4",
  "collection": "Ads",
  "poster": "/video-posters/ad3.jpg",
  "duration": 83.633333,
  "width": 720,
  "height": 1280,
  "modifiedAt": "2026-11-23T10:59:59.785360+00:00",
  "sizeBytes": 10377178
},
  {
    id: '1uvjGuk7A8mStTjU2kGT3xFY2qy6KF9JW',
    driveFileId: '1uvjGuk7A8mStTjU2kGT3xFY2qy6KF9JW',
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
    driveFileId: '1KHINb2j8f-YMGmesYewwU0GX_zAOyPQ-',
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
    driveFileId: '1QfUnVuINSnlJdN7yGosmeeuARzBbAbRd',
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
    driveFileId: '1dEA07kwgU1bFQfWYhK9nkP1fXSseuWdV',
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
    driveFileId: '1YKU4Ya-DR_2CqtEv0u9Z6uvnFx6fKDoz',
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
