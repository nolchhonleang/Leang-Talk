import { useEffect, useRef, useState, useCallback } from 'react';
import { SignalMessage } from '../types';
import { getSignalingUrl } from '../utils/signalingUrl';

interface UseWebRTCSignalingProps {
  roomId: string;
  userId: string;
  onMessage?: (message: SignalMessage) => void;
}

export const useWebRTCSignaling = ({ roomId, userId, onMessage }: UseWebRTCSignalingProps) => {
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  const connect = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    const wsUrl = getSignalingUrl();

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
          reconnectTimeoutRef.current = null;
        }
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as SignalMessage;
          onMessageRef.current?.(msg);
        } catch (error) {
          console.error('Failed to parse signaling message', error);
        }
      };

      ws.onerror = () => {
        setIsConnected(false);
      };

      ws.onclose = () => {
        setIsConnected(false);
        if (!reconnectTimeoutRef.current) {
          reconnectTimeoutRef.current = setTimeout(() => {
            reconnectTimeoutRef.current = null;
            connect();
          }, 3000);
        }
      };
    } catch (error) {
      console.error('Failed to connect to signaling server', error);
      setIsConnected(false);
    }
  };

  const sendMessage = useCallback(
    (message: SignalMessage) => {
      if (wsRef.current?.readyState !== WebSocket.OPEN) return;
      wsRef.current.send(
        JSON.stringify({
          ...message,
          roomId,
          timestamp: Date.now(),
        })
      );
    },
    [roomId]
  );

  useEffect(() => {
    connect();
    return () => {
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      wsRef.current?.close();
    };
  }, [roomId]);

  useEffect(() => {
    if (!isConnected) return;
    const interval = setInterval(() => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({ type: 'ping', roomId, senderId: userId, timestamp: Date.now() })
        );
      }
    }, 25000);
    return () => clearInterval(interval);
  }, [isConnected, roomId, userId]);

  return { isConnected, sendMessage };
};
