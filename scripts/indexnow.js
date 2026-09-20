// Submit all site URLs to the IndexNow protocol (Bing, Yandex, Seznam, Naver)
const key = '6fc69b9ce43848b3be53668898aab7df';
const host = 'imagesresizers.com';

const urlList = [
  'https://imagesresizers.com/',
  'https://imagesresizers.com/contact/',
  'https://imagesresizers.com/de/',
  'https://imagesresizers.com/es/',
  'https://imagesresizers.com/fr/',
  'https://imagesresizers.com/it/',
  'https://imagesresizers.com/privacy/',
  'https://imagesresizers.com/pt/',
  'https://imagesresizers.com/terms/',
  'https://imagesresizers.com/zh/'
];

async function submitIndexNow() {
  const payload = {
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8'
      },
      body: JSON.stringify(payload)
    });

    if (res.status === 200 || res.status === 202) {
      console.log(`Successfully submitted ${urlList.length} URLs to IndexNow! (Status: ${res.status})`);
    } else {
      console.log(`IndexNow response: ${res.status} ${res.statusText}`);
      const text = await res.text();
      if (text) console.log(text);
    }
  } catch (err) {
    console.error('Error submitting to IndexNow:', err.message);
  }
}

submitIndexNow();
