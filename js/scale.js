const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const modalElement = document.querySelector('.img-upload');
const smallerButtonElement = modalElement.querySelector('.scale__control--smaller');
const biggerButtonElement = modalElement.querySelector('.scale__control--bigger');
const scaleInputElement = modalElement.querySelector('.scale__control--value');
const imageElement = modalElement.querySelector('.img-upload__preview img');

const setScale = (value) => {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
  scaleInputElement.value = `${scale}%`;
  imageElement.style.transform = `scale(${scale / 100})`;
};

const changeScale = (step) => {
  const currentScale = parseInt(scaleInputElement.value, 10);
  const scale = Number.isNaN(currentScale) ? DEFAULT_SCALE : currentScale;
  setScale(scale + step);
};

const onSmallerButtonClick = () => changeScale(-SCALE_STEP);

const onBiggerButtonClick = () => changeScale(SCALE_STEP);

const resetScale = () => setScale(DEFAULT_SCALE);

smallerButtonElement.addEventListener('click', onSmallerButtonClick);
biggerButtonElement.addEventListener('click', onBiggerButtonClick);

export { resetScale };
