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
  startCamera: (deviceId?: string) => Promise<void>;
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

  // Cek dukungan browser
  const isBrowserSupported = useCallback((): boolean => {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  }, []);

  // Dapatkan daftar kamera yang tersedia
  const getCameraDevices = useCallback(async (): Promise<CameraDevice[]> => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices
        .filter(device => device.kind === 'videoinput')
        .map(device => ({
          deviceId: device.deviceId,
          label: device.label || `Kamera ${device.deviceId.slice(0, 5)}...`
        }));
      
      setDevices(videoDevices);
      return videoDevices;
    } catch (err) {
      console.error('Gagal mendapatkan daftar kamera:', err);
      return [];
    }
  }, []);

  // Minta izin akses kamera
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (!isBrowserSupported()) {
      setError('Browser tidak mendukung akses kamera');
      return false;
    }

    try {
      setStatus('requesting');
      // Minta izin dengan constraints minimal
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true,
        audio: false 
      });
      
      // Hentikan stream sementara
      stream.getTracks().forEach(track => track.stop());
      
      setHasPermission(true);
      setError(null);
      
      // Setelah izin diberikan, kita bisa dapatkan daftar device dengan label
      await getCameraDevices();
      
      return true;
    } catch (err) {
      setHasPermission(false);
      setStatus('error');
      
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setError('Izin kamera ditolak. Izinkan akses kamera di browser Anda.');
        } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
          setError('Tidak ada kamera ditemukan di perangkat ini.');
        } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
          setError('Kamera sedang digunakan oleh aplikasi lain.');
        } else {
          setError(`Gagal mengakses kamera: ${err.message}`);
        }
      } else {
        setError('Terjadi kesalahan tidak diketahui');
      }
      
      return false;
    }
  }, [isBrowserSupported, getCameraDevices]);

  // Hentikan kamera
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
        track.enabled = false;
      });
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setStatus('stopped');
  }, []);

  // Mulai kamera
  const startCamera = useCallback(async (deviceId?: string): Promise<void> => {
    // Bersihkan stream lama jika ada
    stopCamera();

    if (!hasPermission) {
      const permitted = await requestPermission();
      if (!permitted) return;
    }

    try {
      setStatus('requesting');
      setError(null);

      // Siapkan constraints
      const constraints: MediaStreamConstraints = {
        video: deviceId 
          ? { deviceId: { exact: deviceId } }
          : { facingMode: 'user' }, // default kamera depan
        audio: false
      };

      // Minta stream kamera
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      // Set stream ke video element

      setStatus('active');
      
     // Panggil getCameraDevices() untuk mendapatkan daftar terbaru dengan label lengkap.
      // Fungsi ini juga akan memanggil setDevices() untuk update state.
      const currentDevices = await getCameraDevices();

      // Jika deviceId tidak diberikan, set default dari daftar yang baru didapat.
      // Jika diberikan, pastikan itu yang terpilih.
      if (deviceId) {
        setSelectedDeviceId(deviceId);
      } else if (currentDevices.length > 0) {
        setSelectedDeviceId(currentDevices[0].deviceId);
      }

    } catch (err) {
      setStatus('error');
      
      if (err instanceof Error) {
        if (err.name === 'NotAllowedError') {
          setError('Izin kamera ditolak. Periksa pengaturan browser Anda.');
          setHasPermission(false);
        } else if (err.name === 'NotFoundError') {
          setError('Kamera dengan spesifikasi tersebut tidak ditemukan.');
        } else if (err.name === 'OverconstrainedError') {
          setError('Kamera tidak mendukung resolusi yang diminta.');
        } else {
          setError(`Gagal memulai kamera: ${err.message}`);
        }
      } else {
        setError('Gagal memulai kamera');
      }
      
      console.error('startCamera error:', err);
    }
  }, [hasPermission, requestPermission, stopCamera, getCameraDevices]);

  // Bersihkan stream saat komponen unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Dapatkan daftar device saat mount (jika sudah ada izin)
  useEffect(() => {
    if (hasPermission) {
      getCameraDevices();
    }
  }, [hasPermission, getCameraDevices]);

  // Sambungkan stream ke elemen video setelah status menjadi active dan video di-render di layar
  useEffect(() => {
    if (status === 'active' && videoRef.current && streamRef.current) {
      const videoElement = videoRef.current;
      videoElement.srcObject = streamRef.current;
      
      videoElement.onloadedmetadata = () => {
        videoElement.play().catch(err => {
          console.error('Gagal memutar video:', err);
        });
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