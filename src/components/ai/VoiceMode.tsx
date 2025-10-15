import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import {
  Microphone,
  Stop,
  X
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useAIAssistant } from '@/lib/ai-assistant'

interface VoiceModeProps {
  open: boolean
  onClose: () => void
  language: 'en' | 'hi'
  onLanguageToggle: () => void
}

export function VoiceMode({ open, onClose, language, onLanguageToggle }: VoiceModeProps) {
  const { createVoiceConversation, voiceQueriesRemaining } = useAIAssistant()
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [aiResponse, setAIResponse] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)
  
  const recognitionRef = useRef<any>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animationFrameRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!open) return

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : 'en-US'

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex
        const transcriptText = event.results[current][0].transcript
        setTranscript(transcriptText)
      }

      recognitionRef.current.onend = () => {
        setIsRecording(false)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error)
        if (event.error !== 'no-speech') {
          toast.error('Voice recognition error. Please try again.')
        }
        setIsRecording(false)
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (audioContextRef.current) {
        audioContextRef.current.close()
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [open, language])

  const startRecording = async () => {
    if (voiceQueriesRemaining <= 0) {
      toast.error('You have reached your voice query limit for this month')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      
      audioContextRef.current = new AudioContext()
      analyserRef.current = audioContextRef.current.createAnalyser()
      const source = audioContextRef.current.createMediaStreamSource(stream)
      source.connect(analyserRef.current)
      analyserRef.current.fftSize = 256
      
      visualizeAudio()

      if (recognitionRef.current) {
        recognitionRef.current.start()
        setIsRecording(true)
        setTranscript('')
        setAIResponse('')
      } else {
        toast.error('Speech recognition is not supported in your browser')
      }
    } catch (error) {
      toast.error('Could not access microphone')
      console.error('Microphone error:', error)
    }
  }

  const visualizeAudio = () => {
    if (!analyserRef.current) return

    const bufferLength = analyserRef.current.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)

    const animate = () => {
      analyserRef.current?.getByteFrequencyData(dataArray)
      const average = dataArray.reduce((a, b) => a + b) / bufferLength
      setAudioLevel(average / 255)
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()
  }

  const handleStopRecording = async () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    if (audioContextRef.current) {
      audioContextRef.current.close()
    }

    setIsRecording(false)

    if (transcript.trim()) {
      setIsProcessing(true)
      try {
        const result = await createVoiceConversation(transcript, language)
        setAIResponse(result.response)
        
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(result.response)
          utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US'
          utterance.rate = 0.9
          window.speechSynthesis.speak(utterance)
        }
      } catch (error) {
        if (error instanceof Error && error.message === 'VOICE_LIMIT_REACHED') {
          toast.error('You have reached your voice query limit for this month')
        } else {
          toast.error('Failed to get AI response. Please try again.')
        }
      } finally {
        setIsProcessing(false)
      }
    }
  }

  const handleClose = () => {
    if (isRecording) {
      handleStopRecording()
    }
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(newOpen) => !newOpen && handleClose()}>
      <DialogContent className="max-w-2xl p-0 gap-0"  onInteractOutside={(e) => e.preventDefault()}>
        <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-background p-8 min-h-[500px] flex flex-col">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4"
            onClick={handleClose}
          >
            <X size={20} />
          </Button>

          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="relative">
              <div
                className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center transition-transform duration-200"
                style={{
                  transform: `scale(${1 + audioLevel * 0.3})`
                }}
              >
                <div
                  className="w-24 h-24 rounded-full bg-primary/30 flex items-center justify-center transition-transform duration-200"
                  style={{
                    transform: `scale(${1 + audioLevel * 0.4})`
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-full bg-primary flex items-center justify-center transition-transform duration-200"
                    style={{
                      transform: `scale(${1 + audioLevel * 0.5})`
                    }}
                  >
                    <Microphone size={32} weight="fill" className="text-primary-foreground" />
                  </div>
                </div>
              </div>

              {isRecording && (
                <div className="absolute -inset-4">
                  <div className="w-full h-full rounded-full border-4 border-primary/30 animate-ping" />
                </div>
              )}
            </div>

            <div className="text-center space-y-2 max-w-md">
              {!isRecording && !transcript && !isProcessing && (
                <>
                  <h3 className="text-2xl font-bold">Voice Assistant</h3>
                  <p className="text-muted-foreground">
                    Tap the button below to start speaking
                  </p>
                </>
              )}

              {isRecording && (
                <>
                  <h3 className="text-2xl font-bold">Listening...</h3>
                  <p className="text-muted-foreground">Speak your question</p>
                </>
              )}

              {isProcessing && (
                <>
                  <h3 className="text-2xl font-bold">Processing...</h3>
                  <p className="text-muted-foreground">Getting your answer</p>
                </>
              )}

              {aiResponse && (
                <>
                  <h3 className="text-2xl font-bold">Here's your answer</h3>
                </>
              )}
            </div>

            {transcript && (
              <Card className="max-w-md w-full">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">You said:</p>
                  <p className="text-sm">{transcript}</p>
                </CardContent>
              </Card>
            )}

            {aiResponse && (
              <Card className="max-w-md w-full bg-primary/5">
                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">AI Response:</p>
                  <p className="text-sm">{aiResponse}</p>
                </CardContent>
              </Card>
            )}

            <div className="flex gap-3">
              {!isRecording ? (
                <Button
                  size="lg"
                  onClick={startRecording}
                  disabled={isProcessing}
                  className="gap-2"
                >
                  <Microphone size={20} weight="fill" />
                  Start Recording
                </Button>
              ) : (
                <Button
                  size="lg"
                  variant="destructive"
                  onClick={handleStopRecording}
                  className="gap-2"
                >
                  <Stop size={20} weight="fill" />
                  Stop Recording
                </Button>
              )}

              <Button
                size="lg"
                variant="outline"
                onClick={onLanguageToggle}
                disabled={isRecording || isProcessing}
              >
                {language === 'en' ? 'English' : 'हिंदी'}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">
              {voiceQueriesRemaining} voice queries remaining this month
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
