// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const title = document.getElementById('opening-title');
    const words = [...title.querySelectorAll('.op-word')];
    motionKit.measure(() => {
      motionKit.set(title, { '--opening-title-w': `${title.offsetWidth}px`, '--opening-title-h': `${title.offsetHeight}px` });
      words.forEach(word => motionKit.set(word, { '--opening-word-x': `${word.offsetLeft - title.offsetLeft}px`, '--opening-word-y': `${word.offsetTop - title.offsetTop}px` }));
    });
  });

  // scene-script:looks
  motionKit.scene('looks', () => {
    const track = document.getElementById('looks').querySelector('.lk-track');
    motionKit.measure(() => motionKit.set(track, { '--looks-travel': `${Math.max(0, track.scrollWidth - track.parentElement.clientWidth)}px` }));
  });
}
