import { useState, useRef, useCallback, useEffect } from 'react';

// Type definitions
export type CameraStatus = 'idle' | 'requesting' | 'active' | 'error' | 'stopped';
export type CameraDevice = {
  deviceId: string;
  label: string;
};

interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement>;
  status: CameraStatus;
  error: string | null;
  devices: CameraDevice[];
  selectedDeviceId: string | null;
  startCamera: (deviceId?: string, isAutoStart?: boolean) => Promise<void>;
  stopCamera: () => void;
  requestPermission: () => Promise<boolean>;
  hasPermission: boolean;
}

export const useCamera = (): UseCameraReturn => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<CameraStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [devices, setDevices] = useState<CameraDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  
  const streamRef = useRef<MediaStream | null>(null);
  const isMountedRef = useRef(true);
  const devicesRef = useRef<CameraDevice[]>([]);
  devicesRef.current = devices;

  // Cek dukungan browser
  const isBrowserSupported = useCallback((): boolean => {
    return !!(typeof navigator !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }, []);

  // Dapatkan daftar kamera yang tersedia
  const getCameraDevices = useCallback(async (): Promise<CameraDevice[]> => {
    try {
      if (!isBrowserSupported()) return [];
      const devList = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devList
        .filter(device => device.kind === 'videoinput')
        .map(device => ({
          deviceId: device.deviceId,
          label: device.label || `Kamera ${device.deviceId.slice(0, 5)}...`
        }));
      
      if (isMountedRef.current) {
        setDevices(videoDevices);
      }
      return videoDevices;
    } catch (err) {
      console.error('Gagal mendapatkan daftar kamera:', err);
      return [];
    }
  }, [isBrowserSupported]);

  // Hentikan kamera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      try {
        streamRef.current.getTracks().forEach(track => {
          track.stop();
          track.enabled = false;
        });
      } catch (e) {
        console.warn('Error stopping camera track:', e);
      }
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    if (isMountedRef.current) {
      setStatus('stopped');
    }
  }, []);

  // Minta izin akses kamera
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!isBrowserSupported()) {
      if (isMountedRef.current) {
        setError('Browser tidak mendukung akses kamera');
      }
      return false;
    }

    try {
      if (isMountedRef.current) setStatus('requesting');
      // Minta izin langsung
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true,
        audio: false 
      });
      
      if (!isMountedRef.current) {
        // Komponen unmounted saat menunggu izin - matikan stream agar hardware tidak bocor
        stream.getTracks().forEach(track => track.stop());
        return false;
      }

      setHasPermission(true);
      setError(null);
      streamRef.current = stream;
      setStatus('active');
      
      // Update device list
      await getCameraDevices();
      return true;
    } catch (err) {
      if (!isMountedRef.current) return false;
      setHasPermission(false);
      setStatus('error');
      
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setError('Izin kamera ditolak. Izinkan akses kamera di browser Anda.');
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          setError('Tidak ada kamera ditemukan di perangkat ini.');
        } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError' || err.message.includes('Could not start video source')) {
          setError('Kamera tidak dapat diakses (sedang digunakan aplikasi/tab lain). Tutup aplikasi lain lalu coba lagi.');
        } else {
          setError(`Gagal mengakses kamera: ${err.message}`);
        }
      } else {
        setError('Terjadi kesalahan tidak diketahui saat mengakses kamera.');
      }
      
      return false;
    }
  }, [isBrowserSupported, getCameraDevices]);

  // Mulai kamera dengan strategi fallback otomatis
  const startCamera = useCallback(async (deviceId?: string, isAutoStart: boolean = false): Promise<void> => {
    if (!isBrowserSupported()) {
      if (isMountedRef.current) {
        setStatus('error');
        setError('Browser tidak mendukung akses kamera.');
      }
      return;
    }

    // Cek status izin lebih awal saat auto-start agar tidak memicu penolakan berulang
    if (isAutoStart && typeof navigator !== 'undefined' && navigator.permissions?.query) {
      try {
        const perm = await navigator.permissions.query({ name: 'camera' as PermissionName });
        if (perm.state === 'denied') {
          if (isMountedRef.current) {
            setHasPermission(false);
            setStatus('error');
            setError('Izin akses kamera sedang diblokir di browser. Aktifkan izin kamera pada pengaturan browser Anda, atau unggah foto langsung dari perangkat.');
          }
          return;
        }
      } catch {
        // Beberapa browser (seperti Safari) tidak mendukung query izin 'camera'; lanjutkan normal
      }
    }

    // Bersihkan stream lama jika ada dan beri jeda singkat agar hardware melepaskan resource
    if (streamRef.current) {
      stopCamera();
      await new Promise(resolve => setTimeout(resolve, 150));
    }

    if (!isMountedRef.current) return;
    setStatus('requesting');
    setError(null);

    // Siapkan daftar strategi constraints
    const strategies: MediaStreamConstraints[] = deviceId
      ? [
          {
            video: {
              deviceId: { exact: deviceId },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
            audio: false
          },
          {
            video: {
              deviceId: { exact: deviceId },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false
          },
          {
            video: {
              deviceId: { exact: deviceId }
            },
            audio: false
          }
        ]
      : [
          {
            video: {
              facingMode: 'user',
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
            audio: false
          },
          {
            video: {
              facingMode: 'user',
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false
          },
          {
            video: true,
            audio: false
          }
        ];

    let activeStream: MediaStream | null = null;
    let lastError: unknown = null;

    for (let i = 0; i < strategies.length; i++) {
      if (!isMountedRef.current) break;
      try {
        activeStream = await navigator.mediaDevices.getUserMedia(strategies[i]);
        if (activeStream) {
          break;
        }
      } catch (err) {
        lastError = err;
        // Jika izin ditolak atau kamera tidak ditemukan, hentikan percobaan fallback segera
        if (
          err instanceof Error &&
          (err.name === 'NotAllowedError' ||
            err.name === 'PermissionDeniedError' ||
            err.name === 'NotFoundError' ||
            err.name === 'DevicesNotFoundError')
        ) {
          break;
        }
        if (i < strategies.length - 1 && isMountedRef.current) {
          await new Promise(resolve => setTimeout(resolve, 120));
        }
      }
    }

    // Proteksi lifecycle: jika komponen unmount saat getUserMedia sedang berlangsung
    if (!isMountedRef.current) {
      if (activeStream) {
        activeStream.getTracks().forEach(t => t.stop());
      }
      return;
    }

    if (activeStream) {
      streamRef.current = activeStream;
      setHasPermission(true);
      setError(null);
      setStatus('active');

      // Sambungkan langsung jika videoRef sudah terpasang
      if (videoRef.current) {
        videoRef.current.srcObject = activeStream;
        videoRef.current.play().catch(e => console.warn('Autoplay error:', e));
      }

      // Pastikan selectedDeviceId sesuai dengan track aktif atau deviceId yang diminta
      if (deviceId) {
        setSelectedDeviceId(deviceId);
      } else {
        const videoTrack = activeStream.getVideoTracks()[0];
        const trackDeviceId = videoTrack?.getSettings()?.deviceId;
        if (trackDeviceId) {
          setSelectedDeviceId(trackDeviceId);
        }
      }

      // Perbarui daftar device jika label belum terisi
      try {
        const currentDevices = await getCameraDevices();
        if (!deviceId && currentDevices.length > 0 && isMountedRef.current) {
          setSelectedDeviceId(prev => prev || currentDevices[0].deviceId);
        }
      } catch (e) {
        console.warn('Error fetching camera devices:', e);
      }
    } else {
      if (!isMountedRef.current) return;
      setStatus('error');

      // Identifikasi nama perangkat yang gagal dibuka secara fresh tanpa stale closure
      const currentDevices = devicesRef.current;
      const targetDevice = currentDevices.find(d => d.deviceId === deviceId);
      const devName = targetDevice?.label ? `"${targetDevice.label}"` : 'Kamera';

      if (lastError instanceof Error) {
        const errMsg = lastError.message || '';
        if (lastError.name === 'NotAllowedError' || lastError.name === 'PermissionDeniedError') {
          setError('Izin akses kamera ditolak. Aktifkan izin kamera pada bilah alamat browser Anda lalu coba lagi, atau unggah foto langsung dari perangkat.');
          setHasPermission(false);
        } else if (lastError.name === 'NotFoundError' || lastError.name === 'DevicesNotFoundError') {
          setError(`${devName} tidak ditemukan atau terputus. Anda tetap dapat mengunggah foto dari perangkat.`);
        } else if (
          lastError.name === 'NotReadableError' || 
          lastError.name === 'TrackStartError' || 
          errMsg.includes('Could not start video source')
        ) {
          setError(`${devName} tidak dapat diakses (sedang digunakan aplikasi lain atau belum terhubung).`);
        } else if (lastError.name === 'OverconstrainedError') {
          setError(`Format video ${devName} tidak didukung oleh perangkat.`);
        } else {
          setError(`Gagal memulai ${devName}: ${errMsg}`);
        }
      } else {
        setError(`Gagal memulai ${devName}.`);
      }
    }
  }, [isBrowserSupported, stopCamera, getCameraDevices]);

  // Lifecycle & unmount cleanup listener
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      stopCamera();
    };
  }, [stopCamera]);

  // Dapatkan daftar device saat mount (jika sudah ada izin)
  useEffect(() => {
    if (hasPermission && isMountedRef.current) {
      getCameraDevices();
    }
  }, [hasPermission, getCameraDevices]);

  // Sambungkan stream ke elemen video dengan event listener yang dibersihkan dengan aman
  useEffect(() => {
    if (status === 'active' && videoRef.current && streamRef.current) {
      const videoElement = videoRef.current;
      videoElement.srcObject = streamRef.current;
      
      const handleMetadata = () => {
        videoElement.play().catch(err => {
          console.error('Gagal memutar video:', err);
        });
      };

      videoElement.addEventListener('loadedmetadata', handleMetadata);
      // Fallback jika loadedmetadata sudah terpicu sebelumnya
      if (videoElement.readyState >= 1) {
        handleMetadata();
      }

      return () => {
        videoElement.removeEventListener('loadedmetadata', handleMetadata);
      };
    }
  }, [status]);

  return {
    videoRef,
    status,
    error,
    devices,
    selectedDeviceId,
    startCamera,
    stopCamera,
    requestPermission,
    hasPermission
  };
};

export default useCamera;