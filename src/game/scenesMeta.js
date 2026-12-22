/**
 * FOUR DAYS — Visual Scene Metadata
 * Connects every narrative environment to its hand-painted artwork (or layered
 * illustrated SVG backdrop), ambient lighting harmony, music mood, and particles.
 */

export const SCENES_META = {
  title: {
    id: 'title',
    artType: 'image',
    image: '/assets/scenes/title-dawn.jpg',
    lighting: 'morning',
    mood: 'title',
    particles: 'morning',
  },
  bedroom: {
    id: 'bedroom',
    artType: 'svg-bedroom',
    image: null,
    lighting: 'morning',
    mood: 'morning',
    particles: 'morning',
  },
  lane: {
    id: 'lane',
    artType: 'image',
    image: '/assets/scenes/village-lane.jpg',
    lighting: 'day',
    mood: 'morning',
    particles: 'petals',
  },
  shop: {
    id: 'shop',
    artType: 'image',
    image: '/assets/scenes/local-shop.jpg',
    lighting: 'day',
    mood: 'day',
    particles: 'dust',
  },
  courtyard: {
    id: 'courtyard',
    artType: 'image',
    image: '/assets/scenes/school-courtyard.jpg',
    lighting: 'day',
    mood: 'day',
    particles: 'petals',
  },
  classroom: {
    id: 'classroom',
    artType: 'image',
    image: '/assets/scenes/classroom.jpg',
    lighting: 'day',
    mood: 'day',
    particles: 'dust',
  },
  washroom: {
    id: 'washroom',
    artType: 'svg-washroom',
    image: null,
    lighting: 'cool',
    mood: 'cool',
    particles: 'cool',
  },
  veranda: {
    id: 'veranda',
    artType: 'image',
    image: '/assets/scenes/evening-veranda.jpg',
    lighting: 'dusk',
    mood: 'dusk',
    particles: 'fireflies',
  },
};
