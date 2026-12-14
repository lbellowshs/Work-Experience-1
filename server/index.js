const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');
const e = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {
  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();
  const referral = (req.body.referral || '').trim();
  const elapsedSeconds = Number(req.body.elapsedSeconds); 

  if (referral !== '') {
    return res.json({ ok: true });
  } else if (elapsedSeconds < 3) {
    return res.json({ ok: true });
  } else if (!elapsedSeconds === true) {
    return res.json({ ok: true });
  } else if (typeof elapsedSeconds === 'string' || elapsedSeconds === undefined) {
    return res.json({ ok: true });
  } else if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  } 
  
  sendToSupport({ name, email, message });
  return res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
