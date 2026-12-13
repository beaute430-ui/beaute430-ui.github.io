(() => {
  const button = document.getElementById('s9-start-support');
  const status = document.getElementById('s9-support-status');
  if (!button || !status) return;
  button.addEventListener('click', () => {
    if (document.querySelector('elevenlabs-convai')) {
      status.textContent = 'Voice and chat are available at the bottom of the page.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Opening voice and chat…';
    const widget = document.createElement('elevenlabs-convai');
    widget.setAttribute('agent-id', button.dataset.agentId);
    widget.setAttribute('dismissible', 'true');
    document.body.append(widget);
    const script = document.createElement('script');
    script.src = button.dataset.widgetSrc;
    script.async = true;
    let expired = false;
    let timer;
    const onError = () => {
      if (expired) return;
      expired = true;
      clearTimeout(timer);
      widget.remove();
      script.remove();
      status.textContent = 'Voice and chat did not load. You can still call or email us.';
      button.disabled = false;
    };
    script.onerror = onError;
    script.onload = () => {
      customElements.whenDefined('elevenlabs-convai').then(() => {
        if (expired) return;
        clearTimeout(timer);
        status.textContent = 'Voice and chat are available at the bottom of the page.';
        button.disabled = false;
      });
    };
    timer = setTimeout(onError, 12000);
    document.body.append(script);
  });
})();
