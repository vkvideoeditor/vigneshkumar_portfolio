/**
 * Portfolio & Media Configuration
 * Vignesh Kumar - Video Editor Portfolio
 *
 * All URLs below are verified client-supplied destinations.
 * Labels are intentionally neutral (Project 01 - Project 09) and easily editable.
 * Thumbnails point to replaceable local files under assets/images/projects/.
 */

window.PORTFOLIO_CONFIG = {
  // Optional local showreel MP4 path. Keep null unless a real assets/videos/showreel.mp4 file exists.
  localShowreelVideo: null,
  localShowreelPoster: 'assets/images/hero-poster.jpg',

  featuredShowreel: {
    id: 'showreel-main',
    title: 'Featured Showreel',
    subtitle: 'YouTube Feature Sample',
    platform: 'youtube',
    embedId: 'fo3bOVQvKXU',
    aspect: '16:9',
    url: 'https://youtu.be/fo3bOVQvKXU?si=z9BPxXzDbMdBKMWx',
    thumbnail: 'assets/images/projects/project-09.jpg',
    fallbackThumbnail: 'assets/images/projects/project-09.jpg'
  },

  projects: [
    {
      id: 'project-01',
      number: '01',
      title: 'Project 01',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgKnk-rs5WK',
      url: 'https://www.instagram.com/reel/DgKnk-rs5WK/?avpt=MXRjaTluNDR3ZzNpOA==',
      thumbnail: 'assets/images/projects/project-01.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'cinematic']
    },
    {
      id: 'project-02',
      number: '02',
      title: 'Project 02',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgcqWmmsKrU',
      url: 'https://www.instagram.com/reel/DgcqWmmsKrU/?cnvx=MWgwaDZkOHhjeGVjaQ==',
      thumbnail: 'assets/images/projects/project-02.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'promotional']
    },
    {
      id: 'project-03',
      number: '03',
      title: 'Project 03',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgpMzSMSZHB',
      url: 'https://www.instagram.com/reel/DgpMzSMSZHB/?dmpr=bXc0Yzh1dXEwbXZk',
      thumbnail: 'assets/images/projects/project-03.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'cinematic']
    },
    {
      id: 'project-04',
      number: '04',
      title: 'Project 04',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgpM_LGysH6',
      url: 'https://www.instagram.com/reel/DgpM_LGysH6/?avpt=ejdjeWF6YWFoNXl6',
      thumbnail: 'assets/images/projects/project-04.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'promotional']
    },
    {
      id: 'project-05',
      number: '05',
      title: 'Project 05',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgmbEkcKvNc',
      url: 'https://www.instagram.com/reel/DgmbEkcKvNc/?cnvx=NTFkdmljbzFnYzZ5',
      thumbnail: 'assets/images/projects/project-05.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'cinematic']
    },
    {
      id: 'project-06',
      number: '06',
      title: 'Project 06',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'DgSZMivsWIR',
      url: 'https://www.instagram.com/reel/DgSZMivsWIR/?bqrl=MWl3dmRwZDRxcmVvNg==',
      thumbnail: 'assets/images/projects/project-06.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'promotional']
    },
    {
      id: 'project-07',
      number: '07',
      title: 'Project 07',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'Df484GERTqQ',
      url: 'https://www.instagram.com/reel/Df484GERTqQ/?gwpx=dXh0NXZoNjluMGFi',
      thumbnail: 'assets/images/projects/project-07.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'cinematic']
    },
    {
      id: 'project-08',
      number: '08',
      title: 'Project 08',
      platform: 'instagram',
      platformLabel: 'Instagram Reel',
      aspect: '9:16',
      embedId: 'Df5JTOmx_Tx',
      url: 'https://www.instagram.com/reel/Df5JTOmx_Tx/?knvt=MXNuMGZnOW15eTE1bQ==',
      thumbnail: 'assets/images/projects/project-08.jpg',
      localPreviewVideo: null,
      categories: ['all', 'instagram', 'promotional']
    },
    {
      id: 'project-09',
      number: '09',
      title: 'Project 09',
      platform: 'youtube',
      platformLabel: 'YouTube Video',
      aspect: '16:9',
      embedId: 'fo3bOVQvKXU',
      url: 'https://youtu.be/fo3bOVQvKXU?si=z9BPxXzDbMdBKMWx',
      thumbnail: 'assets/images/projects/project-09.jpg',
      localPreviewVideo: null,
      categories: ['all', 'youtube', 'cinematic']
    }
  ],

  /**
   * Editable Testimonial Slots
   * Keep placeholder copy until verified client reviews are provided.
   */
  testimonials: [
    {
      slot: '01 / CLIENT REVIEW SLOT',
      quote: 'Verified client feedback placeholder. Replace this slot with a real client quote once project reviews are supplied.',
      author: 'Client Name — Editable Slot 01',
      role: 'Project Type / Location'
    },
    {
      slot: '02 / CLIENT REVIEW SLOT',
      quote: 'Verified client feedback placeholder. Ready to feature genuine feedback for YouTube, Reels, or Wedding edits.',
      author: 'Client Name — Editable Slot 02',
      role: 'Project Type / Location'
    },
    {
      slot: '03 / CLIENT REVIEW SLOT',
      quote: 'Verified client feedback placeholder. Swap in authentic client commentary and attribution when available.',
      author: 'Client Name — Editable Slot 03',
      role: 'Project Type / Location'
    }
  ]
};
