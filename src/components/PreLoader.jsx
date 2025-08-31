import { useState, useEffect } from 'react';

const SnackSackLoader = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldFadeOut, setShouldFadeOut] = useState(false);

  useEffect(() => {
    // Match the exact jQuery timing: delay(1000).fadeOut(500)
    const delayTimer = setTimeout(() => {
      setShouldFadeOut(true);
    }, 1200);

    // Remove from DOM after fade completes (1000ms delay + 500ms fade)
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => {
      clearTimeout(delayTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const handleCloseClick = () => {
    // Match jQuery: delay(200).fadeOut(500)
    setTimeout(() => {
      setShouldFadeOut(true);
    }, 200);
    
    setTimeout(() => {
      setIsVisible(false);
    }, 700); // 200ms delay + 500ms fade
  };

  if (!isVisible) return null;

  return (
    <div className={`loader-wrap ${shouldFadeOut ? 'fade-out' : ''}`}>
      <style jsx>{`
        .loader-wrap {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #fff;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 1;
          transition: none;
        }

        .loader-wrap.fade-out {
          opacity: 0;
          transition: opacity 500ms ease;
        }

        .preloader {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preloader-close {
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 14px;
          color: #666;
          cursor: pointer;
        }

        .handle-preloader {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .animation-preloader {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 3px solid #f3f3f3;
          border-top: 3px solid oklch(62.7% 0.194 149.214);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .txt-loading {
          display: flex;
          gap: 5px;
        }

        .letters-loading {
          font-size: 44px;
          font-weight: bold;
          // color: #333;
          color: oklch(62.7% 0.194 149.214);
          display: inline-block;
          animation: shadowRotate 1.4s linear infinite;
        }

        .letters-loading:nth-child(1) { animation-delay: 0s; }
        .letters-loading:nth-child(2) { animation-delay: 0.1s; }
        .letters-loading:nth-child(3) { animation-delay: 0.2s; }
        .letters-loading:nth-child(4) { animation-delay: 0.3s; }
        .letters-loading:nth-child(5) { animation-delay: 0.4s; }
        .letters-loading:nth-child(6) { animation-delay: 0.5s; }
        .letters-loading:nth-child(7) { animation-delay: 0.6s; }
        .letters-loading:nth-child(8) { animation-delay: 0.7s; }
        .letters-loading:nth-child(9) { animation-delay: 0.8s; }
        .letters-loading:nth-child(10) { animation-delay: 0.9s; }
        .letters-loading:nth-child(11) { animation-delay: 1.0s; }
        .letters-loading:nth-child(12) { animation-delay: 1.1s; }
        .letters-loading:nth-child(13) { animation-delay: 1.2s; }
        .letters-loading:nth-child(14) { animation-delay: 1.3s; }
        .letters-loading:nth-child(15) { animation-delay: 1.4s; }

        @keyframes shadowRotate {
          0% {
            text-shadow: 4px 0 0 rgba(51, 51, 51, 0.8);
          }
          25% {
            text-shadow: 0 0 0 rgba(51, 51, 51, 0.2);
          }
          50% {
            text-shadow: -4px 0 0 rgba(51, 51, 51, 0.8);
          }
          75% {
            text-shadow: 0 0 0 rgba(51, 51, 51, 0.2);
          }
          100% {
            text-shadow: 4px 0 0 rgba(51, 51, 51, 0.8);
          }
        }
      `}</style>
      
      <div className="preloader">
        
        <div id="handle-preloader" className="handle-preloader">
          <div className="animation-preloader">
            <div className="spinner"></div>
            <div className="txt-loading">
              <span data-text-preloader="R" className="letters-loading">R</span>
              <span data-text-preloader="A" className="letters-loading">A</span>
              <span data-text-preloader="J" className="letters-loading">J</span>
              <span data-text-preloader="A" className="letters-loading">A</span>
              <span data-text-preloader="R" className="letters-loading">R</span>
              <span data-text-preloader="A" className="letters-loading">A</span>
              <span data-text-preloader="M" className="letters-loading">M</span>
              <span data-text-preloader=" " className="letters-loading">&nbsp;</span>
              <span data-text-preloader="T" className="letters-loading">E</span>
              <span data-text-preloader="R" className="letters-loading">X</span>
              <span data-text-preloader="A" className="letters-loading">P</span>
              <span data-text-preloader="D" className="letters-loading">O</span>
              <span data-text-preloader="E" className="letters-loading">R</span>
              <span data-text-preloader="R" className="letters-loading">T</span>
              <span data-text-preloader="S" className="letters-loading">S</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnackSackLoader;