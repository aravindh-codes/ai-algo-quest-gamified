'use client';

import { useEffect, useState } from 'react';

interface FeedbackModalProps {
  isOpen: boolean;
  isCorrect: boolean;
  message?: string;
  onClose?: () => void;
  onNext?: () => void;
  autoClose?: boolean;
}

export default function FeedbackModal({
  isOpen,
  isCorrect,
  message,
  onClose,
  onNext,
  autoClose = true
}: FeedbackModalProps) {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    setVisible(isOpen);
    if (isOpen && autoClose) {
      const timer = setTimeout(() => {
        setVisible(false);
        onClose?.();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoClose, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`bg-gradient-to-br ${isCorrect ? 'from-green-600 to-green-800' : 'from-red-600 to-red-800'} rounded-lg p-8 text-center max-w-md`}>
        <div className="text-6xl mb-4">
          {isCorrect ? '🎉' : '🤔'}
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">
          {isCorrect ? 'Hooray!' : 'Try Again!'}
        </h2>
        <p className="text-lg text-gray-100 mb-6">
          {message || (isCorrect ? 'Solution is correct!' : 'That\'s not quite right. Keep trying!')}
        </p>
        <div className="flex gap-3 justify-center">
          {!isCorrect && (
            <button
              onClick={() => {
                setVisible(false);
                onClose?.();
              }}
              className="px-6 py-2 bg-white text-red-700 rounded font-semibold hover:bg-gray-100"
            >
              Try Again
            </button>
          )}
          {isCorrect && onNext && (
            <button
              onClick={() => {
                setVisible(false);
                onNext();
              }}
              className="px-6 py-2 bg-white text-green-700 rounded font-semibold hover:bg-gray-100"
            >
              Next Level
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
