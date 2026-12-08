const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');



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

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  } else if (referral !== '') {
    return res.status(400).json({ ok: false, error: 'Spam detected. honey pot filled.' });
  } else if (localStorage.getItem("refreshTimer") < 15) {
    return res.status(400).json({ ok: false, error: 'Spam detected. submitted too quickly.' });
  }
  

  
  sendToSupport({ name, email, message });
  return res.json({ ok: true });

});



app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
