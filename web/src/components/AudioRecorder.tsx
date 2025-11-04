import { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  IconButton,
  LinearProgress,
  Alert,
  Collapse,
  Link,
} from '@mui/material';
import {
  Mic as MicIcon,
  Stop as StopIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Delete as DeleteIcon,
  CloudUpload as UploadIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

interface AudioRecorderProps {
  onAudioRecorded?: (audioBlob: Blob, audioUrl: string) => void;
  onUpload?: (audioBlob: Blob) => Promise<void>;
}

export default function AudioRecorder({ onAudioRecorded, onUpload }: AudioRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      setError(null);

      // Check if browser supports getUserMedia
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Your browser does not support audio recording. Please use Chrome, Firefox, or Edge.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
        if (onAudioRecorded) {
          onAudioRecorded(blob, url);
        }
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err: any) {
      console.error('Error accessing microphone:', err);

      let errorMessage = 'Could not access microphone. ';

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        errorMessage += 'You denied microphone access. Please click the camera icon in your browser\'s address bar and allow microphone access.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        errorMessage += 'No microphone found. Please connect a microphone and try again.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        errorMessage += 'Your microphone is being used by another application. Please close other apps and try again.';
      } else {
        errorMessage += 'Please check your permissions and make sure your microphone is connected.';
      }

      setError(errorMessage);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const togglePlayback = () => {
    if (!audioElementRef.current || !audioUrl) return;

    if (isPlaying) {
      audioElementRef.current.pause();
      setIsPlaying(false);
    } else {
      audioElementRef.current.play();
      setIsPlaying(true);
    }
  };

  const deleteRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setAudioBlob(null);
    setRecordingTime(0);
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleUpload = async () => {
    if (!audioBlob || !onUpload) return;

    setUploading(true);
    try {
      await onUpload(audioBlob);
    } catch (err) {
      console.error('Upload failed:', err);
      setError('Failed to upload audio. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Paper sx={{ p: 3, bgcolor: 'grey.50' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <MicIcon color="primary" />
        <Typography variant="h6" sx={{ flex: 1 }}>Voice Recording</Typography>
        <Button
          size="small"
          startIcon={<InfoIcon />}
          onClick={() => setShowHelp(!showHelp)}
        >
          {showHelp ? 'Hide Help' : 'Need Help?'}
        </Button>
      </Box>

      <Collapse in={showHelp}>
        <Alert severity="info" sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            How to enable microphone access:
          </Typography>
          <Typography variant="body2" component="div">
            <ol style={{ marginLeft: '20px', marginBottom: 0 }}>
              <li>Click the <strong>"Start Recording"</strong> button below</li>
              <li>Your browser will ask for microphone permission</li>
              <li>Click <strong>"Allow"</strong> when prompted</li>
              <li>If you see a camera/microphone icon in the address bar, click it to manage permissions</li>
            </ol>
          </Typography>
          <Typography variant="caption" display="block" sx={{ mt: 1 }}>
            Note: You must allow microphone access for this feature to work. Your privacy is important -
            we never record without your permission.
          </Typography>
        </Alert>
      </Collapse>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* Recording Controls */}
        {!audioUrl && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {!isRecording ? (
              <Button
                variant="contained"
                color="primary"
                startIcon={<MicIcon />}
                onClick={startRecording}
                size="large"
              >
                Start Recording
              </Button>
            ) : (
              <>
                <Button
                  variant="contained"
                  color="error"
                  startIcon={<StopIcon />}
                  onClick={stopRecording}
                  size="large"
                >
                  Stop Recording
                </Button>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Recording: {formatTime(recordingTime)}
                  </Typography>
                  <LinearProgress />
                </Box>
              </>
            )}
          </Box>
        )}

        {/* Playback Controls */}
        {audioUrl && (
          <>
            <audio
              ref={audioElementRef}
              src={audioUrl}
              onEnded={() => setIsPlaying(false)}
              style={{ display: 'none' }}
            />
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                p: 2,
                bgcolor: 'background.paper',
                borderRadius: 1,
              }}
            >
              <IconButton onClick={togglePlayback} color="primary" size="large">
                {isPlaying ? <PauseIcon /> : <PlayIcon />}
              </IconButton>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Recording ({formatTime(recordingTime)})
                </Typography>
              </Box>
              <IconButton onClick={deleteRecording} color="error">
                <DeleteIcon />
              </IconButton>
              {onUpload && (
                <Button
                  variant="contained"
                  startIcon={<UploadIcon />}
                  onClick={handleUpload}
                  disabled={uploading}
                >
                  {uploading ? 'Uploading...' : 'Upload'}
                </Button>
              )}
            </Box>
          </>
        )}

        <Typography variant="caption" color="text.secondary">
          Record your story with your voice. You can play it back and upload it to save with your story.
        </Typography>
      </Box>
    </Paper>
  );
}
