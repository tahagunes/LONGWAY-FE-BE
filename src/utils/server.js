require('dotenv').config({ path: '../../.env' });


const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const AWS = require('aws-sdk');
const app = express();
const fs = require('fs');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const nodemailer = require('nodemailer');
app.use(bodyParser.json());


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.REACT_APP_GMAIL_USER,
    pass: process.env.REACT_APP_GMAIL_PASS
  }
});

function sendVerificationEmail(email, verificationCode) {
  const mailOptions = {
    from: process.env.REACT_APP_GMAIL_USER,
    to: email,
    subject: 'E-posta Doğrulama',
    text: `Doğrulama kodunuz: ${verificationCode}`
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}
function sendRecoveryEmail(email, verificationCode) {
  const mailOptions = {
    from: process.env.REACT_APP_GMAIL_USER,
    to: email,
    subject: 'Şifre Sıfırlama',
    text: `Şifre sıfırlama kodunuz: ${verificationCode}`
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Recovery email sent: ' + info.response);
    }
  });
}
function sendChangeEmail(email, verificationCode) {
  const mailOptions = {
    from: process.env.REACT_APP_GMAIL_USER,
    to: email,
    subject: 'E-posta Değiştirme',
    text: `E-posta değiştirme kodunuz: ${verificationCode}`
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Recovery email sent: ' + info.response);
    }
  });
}
function sendRecoveryEmailWeb(email, recoveryLink) {
  const mailOptions = {
    from: process.env.REACT_APP_GMAIL_USER,
    to: email,
    subject: 'Şifre Sıfırlama',
    html: `<p>Şifre sıfırlama talebiniz alınmıştır. <br>
    Şifrenizi sıfırlamak için aşağıda ki linke tıklayabilirsiniz. <br>
    <br>
     <a href="${recoveryLink}">buraya tıklayınız</a>.
     <br>
     <br> Bu bağlantı 10 dakika içinde geçersiz olacaktır.</p>`
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Recovery email sent: ' + info.response);
    }
  });
}


function sendCustomerEmail(name, email, phone, message) {
  const mailOptions = {
    from: process.env.REACT_APP_GMAIL_USER,
    to: process.env.REACT_APP_CONTACT_EMAIL, // Buraya kendi e-posta adresinizi girin
    subject: 'Yeni İletişim Formu Mesajı',
    text: `
      İsim: ${name}
      E-posta: ${email}
      Telefon: ${phone}
      Mesaj: ${message}
    `,
  };

  transporter.sendMail(mailOptions, function (error, info) {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}
const storage = multer.diskStorage({
  filename: (req, file, cb) => {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

app.use(cors());
// AWS kimlik bilgilerini ve bölgenizi ayarlayın

AWS.config.update({
  accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY,
  secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY,
  region: process.env.REACT_APP_AWS_REGION
});
// S3 hizmetini kullanmak için bir S3 nesnesi oluşturun
const s3 = new AWS.S3();
// MySQL Veritabanı Bağlantısı
const db = mysql.createConnection({
  host: process.env.REACT_APP_DB_HOST,
  user: process.env.REACT_APP_DB_USER,
  password: process.env.REACT_APP_DB_PASS,
  database: process.env.REACT_APP_DB_NAME,
  reconnect: true,  // Enable automatic reconnection
  reconnectDelay: 1000,  // Reconnect after 1 second (adjust as needed)
  multipleStatements: true,  // Allow executing multiple statements in a single query
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    // Handle the error gracefully, you might want to retry the connection or take other actions.
  } else {
    console.log('MySQL connected...');
  }
});

// Optional: Handle errors during the connection's lifetime
db.on('error', (err) => {
  console.error('MySQL connection error:', err);

  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    // Connection lost, attempt to reconnect
    db.connect((reconnectErr) => {
      if (reconnectErr) {
        console.error('Error reconnecting to MySQL:', reconnectErr);
        // Handle the reconnection error gracefully, retry or take other actions
      } else {
        console.log('Reconnected to MySQL...');
      }
    });
  } else {
    // Handle other errors as needed
  }
});

// Uygulama kapatıldığında MySQL bağlantısını kapatma
process.on('SIGINT', () => {
  console.log('Closing MySQL connection...');
  db.end((endErr) => {
    if (endErr) {
      console.error('Error closing MySQL connection:', endErr);
    } else {
      console.log('MySQL connection closed.');
      process.exit(0);
    }
  });
});

function saveToS3(fileContentToSaveS3, user_id) {
  // Dosyayı okuyun
  const fileContent = fs.readFileSync(fileContentToSaveS3);
  // Dosyayı S3'e yükleme işlemi
  const params = {
    Bucket: process.env.REACT_APP_S3_BUCKET_NAME,
    Key: `${user_id}.png`, // Dosya adı olarak seçilen dosyanın adını kullanabilirsiniz.
    Body: fileContent, // Seçilen dosya
    ContentType: 'image/png', // MIME türünü belirtiyoruz (örnek olarak png)
    ACL: 'public-read' // Dosya herkese açık olmalı
  };
  s3.putObject(params, (err, data) => {
    if (err) {
      console.error("s3 error", err);
    } else {
      console.log('Dosya yüklendi:', data);
    }
  });
}

app.post('/api/register-user', upload.single('profile_image'), (req, res) => {
  console.log(req.body);
  const { user_id, email, password, name, surname, phone, address } = req.body;
  const verificationCode = Math.floor(1000 + Math.random() * 9000);
  sendVerificationEmail(email, verificationCode);

  const emailCheckQueryUser = 'SELECT * FROM user WHERE email = ?';
  const emailCheckQueryDriver = 'SELECT * FROM driverUser WHERE email = ?';

  db.query(emailCheckQueryUser, [email], (err, resultsUser) => {
    if (err) {
      return res.status(500).send({ message: 'Database Error1' });
    }

    if (resultsUser.length > 0) {
      return res.status(400).send({ message: 'This email is already registered in user table.' });
    }

    db.query(emailCheckQueryDriver, [email], (err, resultsDriver) => {
      if (err) {
        return res.status(500).send({ message: 'Database Error2' });
      }

      if (resultsDriver.length > 0) {
        return res.status(400).send({ message: 'This email is already registered in driverUser table.' });
      }

      const fileUrl = `${process.env.REACT_APP_S3_BUCKET_URL}/${user_id}.png`;
      saveToS3(req.file.path, user_id);

      const query = 'INSERT INTO user (user_id, email, password, name, surname, phone, address, profile_image, verification_token) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
      db.query(query, [user_id, email, password, name, surname, phone, address, fileUrl, verificationCode], (err) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error3' });
        }
        res.status(200).send({ message: 'User successfully registered' });
      });
    });
  });
});


app.post('/api/register-driver', upload.single('profile_image'), (req, res) => {
  const { driver_id, email, password, name, surname, phone, license_type, address, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year } = req.body;
  const verificationCode = Math.floor(1000 + Math.random() * 9000);  // 4 basamaklı rastgele bir doğrulama kodu üretiyor.
  sendVerificationEmail(email, verificationCode);

  const emailCheckQueryDriver = 'SELECT * FROM driverUser WHERE email = ?';
  const emailCheckQueryUser = 'SELECT * FROM user WHERE email = ?';

  db.query(emailCheckQueryDriver, [email], (err, resultsDriver) => {

    if (err) {
      return res.status(500).send({ message: 'Database Error' });
    }

    if (resultsDriver.length > 0) {
      return res.status(400).send({ message: 'This email is already registered in driverUser table.' });
    }

    db.query(emailCheckQueryUser, [email], (err, resultsUser) => {
      if (err) {
        return res.status(500).send({ message: 'Database Error' });
      }

      if (resultsUser.length > 0) {
        return res.status(400).send({ message: 'This email is already registered in user table.' });
      }


      const fileUrl = `${process.env.REACT_APP_S3_BUCKET_URL}/${driver_id}.png`;
      saveToS3(req.file.path, driver_id);
      const query = 'INSERT INTO driverUser (driver_id, email, password, name, surname, phone, license_type, address, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year, profile_image, verification_token) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
      db.query(query, [driver_id, email, password, name, surname, phone, license_type, address, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year, fileUrl, verificationCode], (err) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error' });
        }
        res.status(200).send({ message: 'Driver successfully registered' });
      });
    });
  });
});


// İş eklemek için endpoint
app.post('/api/jobs-posting', (req, res) => {

  console.log(req.body);
  const { company, type, location, destination, distance, payment, weight, volume, delivery_date, urgency, owner_id } = req.body;

  const query = 'INSERT INTO jobsPost (company, type, location, destination,distance, payment, weight, volume, delivery_date, urgency, owner_id) VALUES (?,?,?,?,?,?,?,?,?,?,?)';
  db.query(query, [company, type, location, destination, distance, payment, weight, volume, delivery_date, urgency, owner_id], (err) => {
    if (err) {
      res.status(500).send({ message: 'Database Error' });
    } else {
      res.status(200).send({ message: 'Job successfully posted' });
    }
  });
});
//İletişim endpoint
app.post('/api/send-email', (req, res) => {
  const { name, email, phone, message } = req.body;

  sendCustomerEmail(name, email, phone, message);

  res.send('Email sent');
});



// İş eklemek için endpoint
app.post('/api/driver-posting', (req, res) => {

  console.log(req.body);
  const { name, surname, location, email, license_type, plate_number, vehicle_type, vehicle_brand,
    vehicle_model, vehicle_year, profile_image, owner_id } = req.body;

  const query = 'INSERT INTO driversPost (name, surname, location, email, license_type, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year, profile_image, owner_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)';
  db.query(query, [name, surname, location, email, license_type, plate_number, vehicle_type, vehicle_brand,
    vehicle_model, vehicle_year, profile_image, owner_id], (err) => {
      if (err) {
        console.log(err);
        res.status(500).send({ message: 'Database Error' });
      } else {
        res.status(200).send({ message: 'Driver successfully posted' });
      }
    });
});

// İş ilanı verilerini çeken API endpoint'i
app.get('/api/jobs-get', (req, res) => {
  const query = 'SELECT * FROM jobsPost';
  db.query(query, (err, results) => {
    if (err) {
      console.log("err", err)
      res.status(500).json({ message: 'Veritabanı hatası' });
    } else {
      res.json(results);

    }
  });
});
// Driver ilanı verilerini çeken API endpoint'i
app.get('/api/drivers-get', (req, res) => {
  const query = 'SELECT * FROM driversPost';
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: 'Veritabanı hatası' });
    } else {
      res.json(results);
    }
  });
});


app.post('/api/mypostings-get', (req, res) => {
  const { owner_id } = req.body;
  const query = `SELECT * FROM driversPost WHERE owner_id = ?`;
  const query2 = `SELECT * FROM jobsPost WHERE owner_id = ?`;
  // Use Promise.all to execute both queries asynchronously
  Promise.all([
    new Promise((resolve, reject) => {
      db.query(query, [owner_id], (err, results) => {
        if (err) {
          console.error(err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    }),
    new Promise((resolve, reject) => {
      db.query(query2, [owner_id], (err, results) => {
        if (err) {
          console.error(err);
          reject(err);
        } else {
          resolve(results);
        }
      });
    }),
  ])
    .then(([driverResults, jobResults]) => {
      // Combine results into a single object with labels
      const combinedResults = {
        driver: driverResults,
        job: jobResults,
      };
      res.json(combinedResults);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: 'Veritabanı hatası' });
    });
});

app.patch('/api/mypostings-driver-update', (req, res) => {
  const { id, owner_id, name, surname, location, email, license_type, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year } = req.body;
  // Gerekli alanların kontrolü
  console.log("istek geldi", req.body)

  if (!id || !owner_id) {
    return res.status(400).send({ message: 'id and owner_id are required.' });
  }

  const driverUpdateData = { name, surname, location, email, license_type, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year };

  const driverUpdateQuery = 'UPDATE driversPost SET ? WHERE id = ? AND owner_id = ?';

  db.query(driverUpdateQuery, [driverUpdateData, id, owner_id], (err, result) => {
    if (err) {
      console.error('Error:', err);
      return res.status(500).send({ message: 'Internal Server Error' });
    }

    // Sorgu başarılı olduysa buraya gelir
    if (result.affectedRows > 0) {
      return res.status(200).send({ message: 'Driver updated successfully' });
    } else {
      return res.status(404).send({ message: 'Driver not found' });
    }
  });
});
app.patch('/api/mypostings-job-update', (req, res) => {
  const { id, owner_id, company, type, location, destination, distance, payment, weight, volume, delivery_date, urgency } = req.body;
  console.log("istek geldi", req.body)

  // Gerekli alanların kontrolü
  if (!id || !owner_id) {
    return res.status(400).send({ message: 'id and owner_id are required.' });
  }

  const jobUpdateData = { company, type, location, destination, distance, payment, weight, volume, delivery_date, urgency };

  const driverUpdateQuery = 'UPDATE jobsPost SET ? WHERE id = ? AND owner_id = ?';

  db.query(driverUpdateQuery, [jobUpdateData, id, owner_id], (err, result) => {
    if (err) {
      console.error('Error:', err);
      return res.status(500).send({ message: 'Internal Server Error' });
    }

    // Sorgu başarılı olduysa buraya gelir
    if (result.affectedRows > 0) {
      return res.status(200).send({ message: 'Job post updated successfully' });
    } else {
      return res.status(404).send({ message: 'Driver not found' });
    }
  });
});

app.delete('/api/mypostings-job-delete/:jobId', (req, res) => {
  const jobId = req.params.jobId;
  const ownerId = req.body.owner_id;
  console.log("istek geldi delete", "a", jobId, "b", ownerId)
  // Gerekli alanların kontrolü
  if (!jobId || !ownerId) {
    return res.status(400).send({ message: 'id and owner_id are required.' });
  }

  const jobDeleteQuery = 'DELETE FROM jobsPost WHERE id = ? AND owner_id = ?';

  db.query(jobDeleteQuery, [jobId, ownerId], (err, result) => {
    if (err) {
      console.error('Error:', err);
      return res.status(500).send({ message: 'Internal Server Error' });
    }

    // Sorgu başarılı olduysa buraya gelir
    if (result.affectedRows > 0) {
      console.log("başarılı")
      return res.status(200).send({ message: 'Job deleted successfully' });
    } else {
      console.log("patladı", result)
      return res.status(404).send({ message: 'Job not found' });
    }
  });
});
app.delete('/api/mypostings-driver-delete/:driverId', (req, res) => {
  const driverId = req.params.driverId;
  const ownerId = req.body.owner_id;

  // Gerekli alanların kontrolü
  if (!driverId || !ownerId) {
    return res.status(400).send({ message: 'id and owner_id are required.' });
  }

  const driverDeleteQuery = 'DELETE FROM driversPost WHERE id = ? AND owner_id = ?';

  db.query(driverDeleteQuery, [driverId, ownerId], (err, result) => {
    if (err) {
      console.error('Error:', err);
      return res.status(500).send({ message: 'Internal Server Error' });
    }

    // Sorgu başarılı olduysa buraya gelir
    if (result.affectedRows > 0) {
      return res.status(200).send({ message: 'driver deleted successfully' });
    } else {
      return res.status(404).send({ message: 'dirver not found' });
    }
  });
});



//kullanıcı giriş kontrolü için
app.post('/api/login', (req, res) => {
  const { enteredEmail, enteredPassword } = req.body;
  console.log(req.body);
  const queryUser = 'SELECT * FROM user WHERE email = ? AND password = ?';
  const queryDriverUser = 'SELECT * FROM driverUser WHERE email = ? AND password = ?';
  db.query(queryUser, [enteredEmail, enteredPassword], (err, results) => {
    if (results && results.length > 0) {
      res.status(200).send({ message: 'User Login Successful', user: results[0] });
    }
    else {      //user db de bulamazsa driverUser a bakıcak
      db.query(queryDriverUser, [enteredEmail, enteredPassword], (err, results) => {

        if (err) {

          return res.status(500).send({ message: 'Database Error' });
        }
        if (results.length > 0) {
          res.status(200).send({ message: 'Driver Login Successful', user: results[0] });
        } else {
          res.status(401).send({ message: 'Invalid email or password' });
        }
      });
    }
  });
});

app.post('/api/user-verification/:id', (req, res) => {
  const { user_id } = req.body;
  const newVerificiation = 'true';
  if (!user_id) {
    return res.status(400).json({ message: 'user_id gereklidir.' });
  }
  const sql = `UPDATE user SET is_verified = ? WHERE user_id = ?`;
  const sql2 = `UPDATE driverUser SET is_verified = ? WHERE driver_id = ?`;
  db.query(sql, [newVerificiation, user_id], (error, results) => {
    if (error) {
      return res.status(500).json({ message: 'Veritabanı güncellemesinde bir hata oluştu.' });
    }
    if (results.affectedRows === 0) { // eğer user da id eşleşmesi bulamazsa sürücülere bakıcak

      db.query(sql2, [newVerificiation, user_id], (error, results2) => {
        if (error) {
          return res.status(500).json({ message: 'Veritabanı güncellemesinde bir hata oluştu.' });
        }
        if (results2.affectedRows === 0) {
          return res.status(404).json({ message: 'Güncellenecek kullanıcı bulunamadı.' });
        }
        res.json({ message: 'Sürücü başarıyla onaylandı.' });
      });
    }
    else {
      res.json({ message: 'Kullanıcı başarıyla onaylandı.' });
    }
  });
});

app.post('/api/updateUserInfo/:id', upload.single('profile_image'), (req, res) => {
  const { user_id, email, password, name, surname, phone, address } = req.body;
  let fileUrl = req.body.profile_image;
  if (!user_id) {
    return res.status(400).json({ message: 'user_id gereklidir.' });
  }
  if (req.file && req.file.path) {
    fileUrl = `${process.env.REACT_APP_S3_BUCKET_URL}/${user_id}.png`;
    saveToS3(req.file.path, user_id);
  }

  const sql = 'UPDATE user SET email = ?, password = ?, name = ?, surname = ?, phone = ?, address = ?, profile_image = ? WHERE user_id = ?';
  db.query(sql, [email, password, name, surname, phone, address, fileUrl, user_id], (error, results) => {
    if (error) {
      return res.status(500).json({ message: 'Veritabanı güncellemesinde bir hata oluştu.' });
    }
    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'Güncellenecek kullanıcı bulunamadı.' });
    }
    res.json({ message: 'Kullanıcı başarıyla güncellendi.' });
  });
});

app.post('/api/updateDriverUserInfo/:id', upload.single('profile_image'), (req, res) => {
  const { driver_id, email, password, name, surname, phone, license_type, address, plate_number,
    vehicle_type, vehicle_brand, vehicle_model, vehicle_year } = req.body;
  let fileUrl = req.body.profile_image;
  if (!driver_id) {
    return res.status(400).json({ message: 'user_id gereklidir.' });
  }
  if (req.file && req.file.path) {
    fileUrl = `${process.env.REACT_APP_S3_BUCKET_URL}/${driver_id}.png`;
    saveToS3(req.file.path, driver_id);
  }
  console.log(req.body)
  const sql = `UPDATE driverUser SET email = ?, password = ?, name = ?, surname = ?, phone = ?, license_type = ?, address = ?, plate_number = ?, vehicle_type = ?, vehicle_brand = ?, vehicle_model = ?, vehicle_year = ?, profile_image = ? WHERE driver_id = ?`;
  db.query(sql, [email, password, name, surname, phone, license_type, address, plate_number, vehicle_type, vehicle_brand, vehicle_model, vehicle_year, fileUrl, driver_id], (error, results) => {
    if (error) {
      console.log(error)
      return res.status(500).json({ message: 'Veritabanı güncellemesinde bir hata oluştu.' });
    }
    if (results.affectedRows === 0) {
      console.log("burda patlıyo")
      return res.status(404).json({ message: 'Güncellenecek kullanıcı bulunamadı.' });
    }

    res.json({ message: 'Kullanıcı başarıyla güncellendi.' });
  });
});

app.get('/api/getUserInfo/:id', (req, res) => {
  const userId = req.params.id;
  // Önce 'user' tablosunda arama yapalım
  db.query('SELECT * FROM user WHERE user_id = ?', [userId], (error, userResults) => {
    if (error) {
      return res.status(500).json({ message: 'Veritabanı sorgusunda bir hata oluştu.' });
    }

    if (userResults.length > 0) {
      return res.json({
        data: userResults[0],
        userTypes: 'user'
      });

    } else {
      // Eğer 'user' tablosunda sonuç yoksa 'driverUser' tablosunda arama yap
      db.query('SELECT * FROM driverUser WHERE driver_id = ?', [userId], (error, driverUserResults) => {
        if (error) {
          return res.status(500).json({ message: 'Veritabanı sorgusunda bir hata oluştu.' });
        }
        if (driverUserResults.length > 0) {
          return res.json({
            data: driverUserResults[0],
            userTypes: 'driver'
          });


        } else {
          return res.status(404).json({ message: 'Kullanıcı bulunamadı.' });
        }
      });
    }
  });
});


//E-mail değiştirmek için endpoint
app.post('/api/recovery-email', (req, res) => {
  const { email } = req.body;
  const verificationCode = Math.floor(1000 + Math.random() * 9000); 

  // Önce e-posta adresinin user veya driverUser tablolarında olup olmadığını kontrol ediyoruz.
  const emailCheckQueryDriver = 'SELECT id FROM driverUser WHERE email = ?';
  const emailCheckQueryUser = 'SELECT id FROM user WHERE email = ?';

  db.query(emailCheckQueryDriver, [email], (err, resultsDriver) => {
    if (err) {
      return res.status(500).send({ message: 'Database Error' });
    }

    if (resultsDriver.length > 0) {
      insertResetRequest(resultsDriver[0].id, 'driverUser', email, verificationCode, res);
    } else {
      db.query(emailCheckQueryUser, [email], (err, resultsUser) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error' });
        }

        if (resultsUser.length > 0) {
          insertResetRequest(resultsUser[0].id, 'user', email, verificationCode, res);
        } else {
          res.status(404).send({ message: 'Email not found in any user table' });
        }
      });
    }
  });
});
app.post('/api/update-email', (req, res) => {
  const { oldEmail, newEmail, resetCode } = req.body;

  const verifyResetCodeQuery = 'SELECT * FROM email_reset_requests WHERE email = ? AND reset_code = ? AND status = "pending"';

  db.query(verifyResetCodeQuery, [oldEmail, resetCode], (err, results) => {
    if (err) {
      return res.status(500).send({ message: 'Database error during verification.' });
    }

    if (results.length === 0) {
      return res.status(404).send({ message: 'Invalid reset code or email.' });
    }

    const requestTime = new Date(results[0].requested_at);
    const currentTime = new Date();
    const differenceInHours = (currentTime - requestTime) / (1000 * 60 * 60);

    if (differenceInHours > 24) {
      const cancelStatusQuery = 'UPDATE email_reset_requests SET status = "cancelled" WHERE email = ? AND reset_code = ?';
      db.query(cancelStatusQuery, [oldEmail, resetCode], (cancelErr, cancelResult) => {
        if (cancelErr) {
          return res.status(500).send({ message: 'Error updating reset request status to cancelled.' });
        }
        return res.status(400).send({ message: 'Reset code has expired.' });
      });
    } else {
      const updateEmailQuery = 'UPDATE user SET email = ? WHERE email = ?';

      db.query(updateEmailQuery, [newEmail, oldEmail], (updateErr, updateResult) => {
        if (updateErr) {
          return res.status(500).send({ message: 'Database error during email update.' });
        }

        // Eğer user tablosunda güncelleme yapıldıysa, işlemi tamamla
        if (updateResult.affectedRows > 0) {
          completeEmailUpdateProcess(oldEmail, resetCode, res);
        } else {
          // user tablosunda güncelleme başarısız olursa, driverUser tablosunu deneyin
          const updateDriverEmailQuery = 'UPDATE driverUser SET email = ? WHERE email = ?';
          db.query(updateDriverEmailQuery, [newEmail, oldEmail], (driverUpdateErr, driverUpdateResult) => {
            if (driverUpdateErr) {
              return res.status(500).send({ message: 'Database error during email update in driverUser table.' });
            }

            if (driverUpdateResult.affectedRows === 0) {
              return res.status(404).send({ message: 'User not found in user or driverUser table, or incorrect reset code.' });
            }

            // Eğer driverUser tablosunda güncelleme yapıldıysa, işlemi tamamla
            completeEmailUpdateProcess(oldEmail, resetCode, res);
          });
        }
      });

      function completeEmailUpdateProcess(oldEmail, resetCode, res) {
        const completeStatusQuery = 'UPDATE email_reset_requests SET status = "completed" WHERE email = ? AND reset_code = ?';
        db.query(completeStatusQuery, [oldEmail, resetCode], (statusErr, statusResult) => {
          if (statusErr) {
            return res.status(500).send({ message: 'Error updating reset request status to completed.' });
          }

          res.send({ message: 'Email updated successfully.' });
        });
      }

    }
  });
});

function completeEmailUpdateProcess(oldEmail, resetCode, res) {
  const completeStatusQuery = 'UPDATE email_reset_requests SET status = "completed" WHERE email = ? AND reset_code = ?';
  db.query(completeStatusQuery, [oldEmail, resetCode], (statusErr, statusResult) => {
    if (statusErr) {
      return res.status(500).send({ message: 'Error updating reset request status to completed.' });
    }

    res.send({ message: 'Email updated successfully.' });
  });
}
function insertResetRequest(userId, userType, email, verificationCode, res) {
  const insertQuery = 'INSERT INTO email_reset_requests (user_id, user_type, email, reset_code) VALUES (?, ?, ?, ?)';

  db.query(insertQuery, [userId, userType, email, verificationCode], (err) => {
    if (err) {
      return res.status(500).send({ message: 'Error inserting reset request' });
    }
    // E-posta gönderme işlemi
    sendChangeEmail(email, verificationCode);
    res.status(200).send({ message: 'Recovery email sent successfully' });
  });
}



function getAdjustedCurrentTimeForDB() {
  const date = new Date();
  date.setHours(date.getHours() + 3);
  return date.toISOString().slice(0, 19).replace('T', ' ');  // 'YYYY-MM-DD HH:MM:SS' formatında döndürür
}

app.post('/api/recovery-password', (req, res) => {
  const { enteredEmail } = req.body;
  const recoveryUUID = uuidv4();

  const queryUser = 'SELECT * FROM user WHERE email = ?';
  const queryDriverUser = 'SELECT * FROM driverUser WHERE email = ?';
  const updateRecoveryInfo = 'UPDATE ?? SET recovery_uuid = ?, recovery_uuid_created_at = ? WHERE email = ?';

  db.query(queryUser, [enteredEmail], (err, results) => {
    if (err) {
      return res.status(500).send({ message: 'Database Error: ' + err.message });
    }

    if (results && results.length > 0) {
      db.query(updateRecoveryInfo, ['user', recoveryUUID, getAdjustedCurrentTimeForDB(), enteredEmail], (err, updateResult) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error: ' + err.message });
        }

        const recoveryLink = `http://localhost:3000/reset-password/${recoveryUUID}`;
        sendRecoveryEmailWeb(enteredEmail, recoveryLink);
        res.status(200).send({ message: 'User table mail matched', user: results[0] });

        setTimeout(() => {
          const updateQuery = 'UPDATE user SET recovery_uuid = NULL, recovery_uuid_created_at = NULL WHERE recovery_uuid = ?';
          db.query(updateQuery, [recoveryUUID], (err, result) => {
            if (err) {
              console.error('UID ve datetime null yapılırken bir hata oluştu:', err);
            }
          });
        }, 10 * 60 * 1000);
      });
    } else {
      db.query(queryDriverUser, [enteredEmail], (err, results) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error: ' + err.message });
        }

        if (results.length > 0) {
          db.query(updateRecoveryInfo, ['driverUser', recoveryUUID, getAdjustedCurrentTimeForDB(), enteredEmail], (err, updateResult) => {
            if (err) {
              return res.status(500).send({ message: 'Database Error: ' + err.message });
            }

            const recoveryLink = `http://localhost:3000/reset-password/${recoveryUUID}`;
            sendRecoveryEmailWeb(enteredEmail, recoveryLink);
            res.status(200).send({ message: 'Driver table mail matched', user: results[0] });

            setTimeout(() => {
              const updateQuery = 'UPDATE driverUser SET recovery_uuid = NULL, recovery_uuid_created_at = NULL WHERE recovery_uuid = ?';
              db.query(updateQuery, [recoveryUUID], (err, result) => {
                if (err) {
                  console.error('UID ve datetime null yapılırken bir hata oluştu:', err);
                }
              });
            }, 10 * 60 * 1000);
          });
        } else {
          res.status(401).send({ message: 'Invalid email' });
        }
      });
    }
  });
});



app.post('/api/reset-password/confirm/:uid', (req, res) => {
  const uid = req.params.uid;
  const { newPassword } = req.body;

  const checkUIDQueryUser = 'SELECT recovery_uuid_created_at FROM user WHERE recovery_uuid = ?';
  const checkUIDQueryDriver = 'SELECT recovery_uuid_created_at FROM driverUser WHERE recovery_uuid = ?';
  const updatePasswordQuery = 'UPDATE ?? SET password = ?, recovery_uuid = NULL, recovery_uuid_created_at = NULL WHERE recovery_uuid = ?';

  const updatePasswordAndInvalidateUUID = (tableName) => {
    db.query(updatePasswordQuery, [tableName, newPassword, uid], (updateErr) => {
      if (updateErr) {
        return res.status(500).send({ message: 'Password update failed: ' + updateErr.message });
      }
      res.send({ success: true, message: 'Password updated successfully' });
    });
  };

  db.query(checkUIDQueryUser, [uid], (err, results) => {
    if (err) {
      return res.status(500).send({ message: 'Database Error: ' + err.message });
    }

    const currentTime = new Date();
    const tenMinutes = 10 * 60 * 1000;

    if (results && results.length > 0) {
      const uidTime = new Date(results[0].recovery_uuid_created_at);
      if (currentTime - uidTime > tenMinutes) {
        return res.status(404).send({ message: 'Invalid or expired UID' });
      }
      updatePasswordAndInvalidateUUID('user');
    } else {
      db.query(checkUIDQueryDriver, [uid], (err, results) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error: ' + err.message });
        }

        if (results && results.length > 0) {
          const uidTime = new Date(results[0].recovery_uuid_created_at);
          if (currentTime - uidTime > tenMinutes) {
            return res.status(404).send({ message: 'Invalid or expired UID' });
          }
          updatePasswordAndInvalidateUUID('driverUser');
        } else {
          res.status(404).send({ message: 'Invalid UID' });
        }
      });
    }
  });
});


app.get('/reset-password/:uid', (req, res) => {
  const { uid } = req.params;

  const checkUIDQuery = 'SELECT recovery_uuid_created_at FROM user WHERE recovery_uuid = ?';

  db.query(checkUIDQuery, [uid], (err, results) => {
    if (err) {
      return res.status(500).send({ message: 'Database Error: ' + err.message });
    }

    if (results.length === 0) {
      return res.status(404).send({ message: 'Invalid or expired UID' });
    }

    const datetime = results[0].recovery_uuid_created_at;
    const currentTime = new Date();
    const uidTime = new Date(datetime);
    const tenMinutes = 10 * 60 * 1000;

    if (currentTime - uidTime > tenMinutes) {
      return res.status(404).send({ message: 'Invalid or expired UID' });
    }

    res.send({ success: true, message: 'Valid UID' });

  });
});

// mobil şifre sıfırlama
app.post('/api/recovery-password', (req, res) => {
  const { enteredEmail } = req.body;
  const verificationCode = Math.floor(1000 + Math.random() * 9000);  // 4 basamaklı rastgele bir doğrulama kodu üretiyor.
  const queryUser = 'SELECT * FROM user WHERE email = ?';
  const queryDriverUser = 'SELECT * FROM driverUser WHERE email = ?';
  db.query(queryUser, [enteredEmail], (err, results) => {
    if (results && results.length > 0) {
      res.status(200).send({ message: 'User table mail eşleşme', user: results[0], recovery_token: verificationCode });
      sendRecoveryEmail(enteredEmail, verificationCode);
    }
    else {      //user db de bulamazsa driverUser a bakıcak
      db.query(queryDriverUser, [enteredEmail], (err, results) => {
        if (err) {
          return res.status(500).send({ message: 'Database Error' });
        }
        if (results.length > 0) {
          res.status(200).send({ message: 'Driver table mail eşleşme', user: results[0], recovery_token: verificationCode });
          sendRecoveryEmail(enteredEmail, verificationCode);
        } else {
          res.status(401).send({ message: 'Invalid email' });
        }
      });
    }
  });
});
//şifre değiştirme
app.post('/api/change-password', (req, res) => {
  const { email, password } = req.body;
  const queryUser = 'UPDATE user SET password = ? WHERE email = ?';
  const queryDriverUser = 'UPDATE driverUser SET password = ? WHERE email = ?';
  db.query(queryUser, [password, email], (error, results) => {
    if (error) {
      return res.status(500).send({ message: 'User Database Error' });
    }
    if (results.affectedRows > 0) {
      res.status(200).send({ message: 'User password changed succesfully' });
    }
    else {      // user db'de güncelleme olmazsa driverUser'a bakıcak
      db.query(queryDriverUser, [password, email], (err, results) => {
        if (err) {
          return res.status(500).send({ message: 'Driver Database Error' });
        }
        if (results.affectedRows > 0) {
          res.status(200).send({ message: 'Driver password changed succesfully' });
        } else {
          res.status(401).send({ message: 'Invalid email or password' });
        }
      });
    }
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
