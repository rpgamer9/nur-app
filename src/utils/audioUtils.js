import { Howl } from 'howler';

// Database Adhan dari berbagai negara
export const ADHAN_AUDIOS = {
  // Makkah
  makkah: {
    name: 'Makkah Adhan',
    muadzin: 'Ali Ahmed Mulla',
    url: '/audio/adhan/makkah.mp3',
    preview: '🎙️ Suara khas Masjidil Haram'
  },
  // Madinah
  madinah: {
    name: 'Madinah Adhan',
    muadzin: 'Ali Abdulrahman Al Huthaify',
    url: '/audio/adhan/madinah.mp3',
    preview: '🎙️ Suara merdu dari Nabawi'
  },
  // Mesir
  mesir: {
    name: 'Mesir Adhan',
    muadzin: 'Sheikh Al-Hussary',
    url: '/audio/adhan/mesir.mp3',
    preview: '🎙️ Qiraah khas Mesir'
  },
  // Turki
  turki: {
    name: 'Turki Adhan',
    muadzin: 'Istanbul Muezzins',
    url: '/audio/adhan/turki.mp3',
    preview: '🎙️ Adhan dengan nada Usmanli'
  },
  // Indonesia
  indonesia: {
    name: 'Indonesia Adhan',
    muadzin: 'Muadzin Nusantara',
    url: '/audio/adhan/indonesia.mp3',
    preview: '🎙️ Adhan khas Indonesia'
  },
  // Malaysia
  malaysia: {
    name: 'Malaysia Adhan',
    muadzin: 'Ustaz Kazim Elias',
    url: '/audio/adhan/malaysia.mp3',
    preview: '🎙️ Adhan gaya Malaysia'
  },
  // Pakistan
  pakistan: {
    name: 'Pakistan Adhan',
    muadzin: 'Qari Waheed Zafar',
    url: '/audio/adhan/pakistan.mp3',
    preview: '🎙️ Adhan dengan nada Qawwali'
  },
  // India
  india: {
    name: 'India Adhan',
    muadzin: 'Muhammad Ali',
    url: '/audio/adhan/india.mp3',
    preview: '🎙️ Adhan khas anak benua'
  },
  // Yaman
  yaman: {
    name: 'Yaman Adhan',
    muadzin: 'Yemeni Style',
    url: '/audio/adhan/yaman.mp3',
    preview: '🎙️ Adhan dengan nada Hadramaut'
  },
  // Afrika
  afrika: {
    name: 'Afrika Adhan',
    muadzin: 'African Style',
    url: '/audio/adhan/afrika.mp3',
    preview: '🎙️ Adhan dengan irama Afrika'
  }
};

export class AdhanPlayer {
  constructor() {
    this.currentSound = null;
    this.isPlaying = false;
  }

  playAdhan(city = 'makkah', onComplete = null) {
    if (this.currentSound) {
      this.currentSound.stop();
    }

    const adhan = ADHAN_AUDIOS[city] || ADHAN_AUDIOS.makkah;
    
    this.currentSound = new Howl({
      src: [adhan.url],
      html5: true,
      volume: 0.8,
      onend: () => {
        this.isPlaying = false;
        if (onComplete) onComplete();
      }
    });

    this.currentSound.play();
    this.isPlaying = true;
    
    return adhan;
  }

  stopAdhan() {
    if (this.currentSound) {
      this.currentSound.stop();
      this.isPlaying = false;
    }
  }

  pauseAdhan() {
    if (this.currentSound) {
      this.currentSound.pause();
      this.isPlaying = false;
    }
  }

  resumeAdhan() {
    if (this.currentSound) {
      this.currentSound.play();
      this.isPlaying = true;
    }
  }

  setVolume(volume) {
    if (this.currentSound) {
      this.currentSound.volume(volume);
    }
  }
}