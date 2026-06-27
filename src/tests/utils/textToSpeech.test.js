import * as tts from 'react-native-tts';
import { speak } from '../../src/utils/textToSpeech';

jest.mock('react-native-tts');

describe('textToSpeech utility', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls Tts.speak with text', () => {
    speak('Hello world');
    expect(tts.stop).toHaveBeenCalled();
    expect(tts.speak).toHaveBeenCalledWith('Hello world');
  });

  it('does not call Tts.speak when text is empty', () => {
    speak('');
    expect(tts.speak).not.toHaveBeenCalled();
  });
});
