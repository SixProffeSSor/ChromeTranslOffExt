import * as tf from '@tensorflow/tfjs';
import * as bergamot from 'bergamot-translator';

async function loadModel() {
  const modelPath = './models/translate-zh_en-1_9.argosmodel'; // путь к вашей модели
  await tf.ready();
  return await bergamot.load(modelPath);
}

let translator;
loadModel().then((model) => {
  translator = new bergamot.Translator(model);
});

document.querySelector('button').addEventListener('click', async () => {
  const inputText = document.getElementById('inputText').value;
  if (!translator || !inputText.trim()) return;

  try {
    const translatedText = await translator.translate(inputText);
    document.getElementById('outputText').innerHTML = `<strong>Translated:</strong> ${translatedText}`;
} catch (err) {
    console.error(err.message);
  }
});
