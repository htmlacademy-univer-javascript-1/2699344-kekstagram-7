import { renderThumbnails } from './thumbnail.js';
import { debounce } from './util.js';
import { initFilter, getFilteredPictures } from './filter.js';
import { getData } from './api.js';
import { showAlert } from './message.js';
import './form.js';

const debouncedRenderThumbnails = debounce(renderThumbnails);

getData()
  .then((data) => {
    initFilter(data, debouncedRenderThumbnails);
    renderThumbnails(getFilteredPictures());
  })
  .catch((err) => {
    showAlert(err.message);
  });
