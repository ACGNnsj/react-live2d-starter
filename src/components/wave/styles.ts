export const playerStyles = {
    container: {
        maxWidth: '800px',
        margin: '40px auto',
        padding: '20px',
        background: '#121212',
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        color: '#fff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    trackInfo: {
        textAlign: 'center',
        marginBottom: '20px',
    },
    title: {
        fontSize: '20px',
        fontWeight: '600',
        margin: '0 0 8px 0',
        color: '#fff',
    },
    artist: {
        fontSize: '14px',
        color: '#b3b3b3',
        margin: '0',
    },
    waveformContainer: {
        position: 'relative',
        height: '120px',
        margin: '20px 0',
        borderRadius: '8px',
        overflow: 'hidden',
        background: '#1e1e1e',
    },
    controls: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        marginTop: '10px',
    },
    playBtn: {
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: '#e81123',
        border: 'none',
        color: '#fff',
        fontSize: '20px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.2s ease',
    },
    volumeSlider: {
        width: '100px',
        height: '6px',
        background: '#282828',
        borderRadius: '3px',
        outline: 'none',
        WebkitAppearance: 'none',
        cursor: 'pointer',
    },
    timeDisplay: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        color: '#b3b3b3',
        marginTop: '10px',
    },
    sliderThumb: `
    -webkit-appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #e81123;
    cursor: pointer;
  `,
    waveformHover: `
    #waveform:hover {
      box-shadow: 0 0 15px rgba(232, 17, 35, 0.3);
    }
  `
};