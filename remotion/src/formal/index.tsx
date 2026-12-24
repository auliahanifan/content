// Video 16:9 "Formal verification" (dates/2026-12-24/formal-verification). Entry sendiri, tidak menyentuh Root kanvas/game.
// Render: lihat README di folder videonya.
import React from 'react';
import {Composition, registerRoot, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {Film} from './Film';
import type {FilmProps} from './lib';

const json = async (p: string) => (await fetch(staticFile(p))).json();

registerRoot(() => (
  <Composition
    id="FormalVerification"
    component={Film}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={90}
    defaultProps={{words: [], paras: [], total: 3} as FilmProps}
    calculateMetadata={async () => {
      const [words, paras, sec] = await Promise.all([json('tts/words.json'), json('tts/final.paras.json'), getAudioDurationInSeconds(staticFile('tts/final.mp3'))]);
      const total = sec + 2.5;
      return {durationInFrames: Math.ceil(total * 30), props: {words, paras, total}};
    }}
  />
));
