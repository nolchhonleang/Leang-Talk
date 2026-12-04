import { useEffect, useState, useRef, useCallback } from 'react';
import { PeerData, SignalMessage, AvatarConfig, ChatMessage, Reaction } from '../types';
import { useWebRTCSignaling } from './useWebRTCSignaling';
import { getRtcConfiguration } from '../utils/rtcConfig';

interface UseWebRTCOptions {
  onPeerJoin?: (name: string) => void;
  onMessage?: (msg: ChatMessage) => void;
}

export const useWebRTC = (
  roomId: string,
  user: { id: string; displayName: string; avatarConfig: AvatarConfig },
  localStream: MediaStream | null,
  options: UseWebRTCOptions = {}
) => {
  const [peers, setPeers] = useState<PeerData[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [reactions, setReactions] = useState<Reaction[]>([]);

  const peerConnections = useRef<Map<string, RTCPeerConnection>>(new Map());
  const peerStreams = useRef<Map<string, MediaStream>>(new Map());
  const screenTrackRef = useRef<MediaStreamTrack | null>(null);
  const sendMessageRef = useRef<(msg: SignalMessage) => void>(() => {});
  const optionsRef = useRef(options);
  optionsRef.current = options;

  /** Avoid offer glare: only the lexicographically greater peer id sends the offer. */
  const shouldInitiateConnection = (peerId: string) => user.id > peerId;

  const rtcConfig = getRtcConfiguration();

  const createPeerConnection = useCallback(
    (targetPeerId: string, initiator: boolean) => {
      if (peerConnections.current.has(targetPeerId)) {
        return peerConnections.current.get(targetPeerId);
      }

      const pc = new RTCPeerConnection(rtcConfig);
      peerConnections.current.set(targetPeerId, pc);

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'disconnected') {
          setTimeout(() => {
            if (peerConnections.current.has(targetPeerId)) {
              peerConnections.current.delete(targetPeerId);
              createPeerConnection(targetPeerId, initiator);
            }
          }, 2000);
        }
      };

      pc.oniceconnectionstatechange = () => {
        if (pc.iceConnectionState === 'failed') {
          pc.restartIce();
        }
      };

      if (localStream) {
        localStream.getTracks().forEach((track) => {
          pc.addTrack(track, localStream);
        });
      }

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendMessageRef.current({
            type: 'ice-candidate',
            senderId: user.id,
            targetId: targetPeerId,
            payload: event.candidate,
          });
        }
      };

      pc.ontrack = (event) => {
        const stream = event.streams[0];
        if (!stream) return;
        peerStreams.current.set(targetPeerId, stream);
        setPeers((prev) =>
          prev.map((p) => (p.id === targetPeerId ? { ...p, stream } : p))
        );
      };

      if (initiator) {
        pc.createOffer()
          .then((offer) => pc.setLocalDescription(offer))
          .then(() => {
            sendMessageRef.current({
              type: 'offer',
              senderId: user.id,
              targetId: targetPeerId,
              payload: pc.localDescription,
            });
          })
          .catch((error) => console.error('Failed to create offer', error));
      }

      return pc;
    },
    [localStream, user.id, rtcConfig]
  );

  const handleSignalingMessage = useCallback(
    (msg: SignalMessage) => {
      if (msg.senderId === user.id) return;

      if (msg.type === 'chat') {
        setChatMessages((prev) => [...prev, msg.payload]);
        optionsRef.current.onMessage?.(msg.payload);
        return;
      }

      if (msg.type === 'reaction') {
        setReactions((prev) => [...prev, msg.payload]);
        setTimeout(
          () => setReactions((prev) => prev.filter((r) => r.id !== msg.payload.id)),
          3000
        );
        return;
      }

      if (msg.type === 'join') {
        const newPeer: PeerData = msg.payload;
        optionsRef.current.onPeerJoin?.(newPeer.displayName);

        setPeers((prev) => {
          if (prev.find((p) => p.id === newPeer.id)) return prev;
          return [...prev, newPeer];
        });

        createPeerConnection(newPeer.id, shouldInitiateConnection(newPeer.id));

        setTimeout(() => {
          sendMessageRef.current({
            type: 'update-state',
            senderId: user.id,
            targetId: newPeer.id,
            payload: {
              id: user.id,
              displayName: user.displayName,
              avatarConfig: user.avatarConfig,
              isMuted: false,
              isCameraOff: false,
              isScreenSharing: !!screenTrackRef.current,
            },
          });
        }, 100);
      }

      if (msg.type === 'update-state') {
        if (msg.targetId && msg.targetId !== user.id) return;
        const peerInfo: Partial<PeerData> = msg.payload;

        setPeers((prev) => {
          const idx = prev.findIndex((p) => p.id === peerInfo.id);
          if (idx >= 0) {
            const updated = [...prev];
            updated[idx] = {
              ...updated[idx],
              ...peerInfo,
              stream: peerStreams.current.get(peerInfo.id!),
            };
            return updated;
          }
          return [...prev, peerInfo as PeerData];
        });
      }

      if (msg.type === 'leave') {
        setPeers((prev) => prev.filter((p) => p.id !== msg.senderId));
        peerConnections.current.get(msg.senderId)?.close();
        peerConnections.current.delete(msg.senderId);
        peerStreams.current.delete(msg.senderId);
      }

      if (msg.targetId === user.id) {
        const pc =
          peerConnections.current.get(msg.senderId) ||
          createPeerConnection(msg.senderId, false);

        if (msg.type === 'offer' && pc) {
          pc.setRemoteDescription(new RTCSessionDescription(msg.payload))
            .then(() => pc.createAnswer())
            .then((answer) => pc.setLocalDescription(answer))
            .then(() => {
              if (pc.localDescription) {
                sendMessageRef.current({
                  type: 'answer',
                  senderId: user.id,
                  targetId: msg.senderId,
                  payload: pc.localDescription,
                });
              }
            })
            .catch((error) => console.error('Failed to handle offer', error));
        } else if (msg.type === 'answer' && pc) {
          pc.setRemoteDescription(new RTCSessionDescription(msg.payload)).catch((error) =>
            console.error('Failed to handle answer', error)
          );
        } else if (msg.type === 'ice-candidate' && pc) {
          pc.addIceCandidate(new RTCIceCandidate(msg.payload)).catch((error) =>
            console.error('Failed to add ICE candidate', error)
          );
        }
      }
    },
    [user.id, user.displayName, user.avatarConfig, createPeerConnection]
  );

  const { isConnected, sendMessage } = useWebRTCSignaling({
    roomId,
    userId: user.id,
    onMessage: handleSignalingMessage,
  });

  useEffect(() => {
    sendMessageRef.current = sendMessage;
  }, [sendMessage]);

  const sendChat = (text: string) => {
    const msg: ChatMessage = {
      id: Math.random().toString(36).slice(2),
      senderId: user.id,
      senderName: user.displayName,
      text,
      timestamp: Date.now(),
    };
    setChatMessages((prev) => [...prev, msg]);
    sendMessage({ type: 'chat', senderId: user.id, payload: msg });
  };

  const sendReaction = (emoji: string) => {
    const reaction: Reaction = {
      id: Math.random().toString(36).slice(2),
      senderId: user.id,
      emoji,
      timestamp: Date.now(),
    };
    setReactions((prev) => [...prev, reaction]);
    setTimeout(() => setReactions((prev) => prev.filter((r) => r.id !== reaction.id)), 3000);
    sendMessage({ type: 'reaction', senderId: user.id, payload: reaction });
  };

  const startScreenShare = async () => {
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });
      const screenTrack = displayStream.getVideoTracks()[0];
      screenTrackRef.current = screenTrack;
      screenTrack.onended = () => {
        stopScreenShare();
      };

      peerConnections.current.forEach((pc) => {
        const videoSender = pc.getSenders().find((s) => s.track?.kind === 'video');
        if (videoSender) videoSender.replaceTrack(screenTrack);
      });

      sendMessage({
        type: 'update-state',
        senderId: user.id,
        payload: { id: user.id, isScreenSharing: true },
      });

      return displayStream;
    } catch (err) {
      console.error('Screen share failed', err);
      return null;
    }
  };

  const stopScreenShare = () => {
    if (screenTrackRef.current) {
      screenTrackRef.current.stop();
      screenTrackRef.current = null;
    }

    if (localStream) {
      const avatarTrack = localStream.getVideoTracks()[0];
      peerConnections.current.forEach((pc) => {
        const videoSender = pc.getSenders().find((s) => s.track?.kind === 'video');
        if (videoSender && avatarTrack) videoSender.replaceTrack(avatarTrack);
      });
    }

    sendMessage({
      type: 'update-state',
      senderId: user.id,
      payload: { id: user.id, isScreenSharing: false },
    });
  };

  useEffect(() => {
    if (!isConnected || !localStream) return;

    const timer = setTimeout(() => {
      sendMessage({
        type: 'join',
        senderId: user.id,
        payload: {
          id: user.id,
          displayName: user.displayName,
          avatarConfig: user.avatarConfig,
          isMuted: false,
          isCameraOff: false,
          isScreenSharing: false,
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      sendMessage({ type: 'leave', senderId: user.id });
      peerConnections.current.forEach((pc) => pc.close());
      peerConnections.current.clear();
      peerStreams.current.clear();
    };
  }, [isConnected, roomId, user.id, localStream, sendMessage]);

  useEffect(() => {
    if (!localStream || screenTrackRef.current) return;

    peerConnections.current.forEach((pc, peerId) => {
      const senders = pc.getSenders();
      localStream.getTracks().forEach((track) => {
        const sender = senders.find((s) => s.track?.kind === track.kind);
        if (sender) sender.replaceTrack(track);
        else pc.addTrack(track, localStream);
      });

      if (pc.signalingState === 'stable') {
        pc.createOffer()
          .then((offer) => pc.setLocalDescription(offer))
          .then(() => {
            sendMessageRef.current({
              type: 'offer',
              senderId: user.id,
              targetId: peerId,
              payload: pc.localDescription,
            });
          })
          .catch((error) => console.error('Failed to renegotiate stream', error));
      }
    });
  }, [localStream, user.id]);

  return {
    peers,
    chatMessages,
    reactions,
    sendChat,
    sendReaction,
    startScreenShare,
    stopScreenShare,
    isConnected,
  };
};
