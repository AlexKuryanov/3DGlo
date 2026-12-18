const modal = () => {
  const popup = document.querySelector('.popup');
  const popupContent = popup.querySelector('.popup-content');
  const popupBtns = document.querySelectorAll('.popup-btn');
  const popupClose = popup.querySelector('.popup-close');
  let reqId;
  let count = 0;
  console.dir(document.documentElement.clientWidth);

  const showModal = () => {
    popup.style.display = 'block';
    if (document.documentElement.clientWidth > 768) {
      reqId = requestAnimationFrame(showModal);
      count++;
      if (count <= 50) {
        popupContent.style.top = count * 3 + 'px';
      }
    }
  };

  const closeModal = () => {
    popup.style.display = 'none';
    count = 0;
    cancelAnimationFrame(reqId);
  };

  popupBtns.forEach((popupBtn) => {
    popupBtn.addEventListener('click', showModal);
  });

  popupClose.addEventListener('click', closeModal);
};

export default modal;
