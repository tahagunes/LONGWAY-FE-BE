import { useForm } from "@mantine/form";
import iconMail from './../../../assets/email16.png';
import iconLock from './../../../assets/lock.png';
import React, { useState, useContext } from "react";
import { Link, useNavigate } from 'react-router-dom';
import UserContext from './../../../utils/UserContext';
import ForgotPasswordModal from '../../PasswordRecoveryModal';
import {
    ActionIcon,
    Anchor,
    Button,
    Divider,
    Group,
    Paper,
    PasswordInput,
    Stack,
    Text,
    TextInput,
} from "@mantine/core";
import './../../../styles/Login.css'

export function AuthenticationForm() {
    const { user, setUser } = useContext(UserContext);
    const [userForVerification, setUserForVerification] = useState(null);
    const [userForVerificationToken, setUserForVerificationToken] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [verificationModalText, setVerificationModalText] = useState('Doğrulama Kodunuzu Giriniz:');
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [showModalLoginError, setShowModalLoginError] = useState(false);
    const [showModalVerificationError, setShowModalVerificationError] = useState(false);
    const [showModalVerificationSuccess, setShowModalVerificationSuccess] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => {
        setIsModalOpen(true);
    }

    const closeModal = () => {
        setIsModalOpen(false);
    }
    const history = useNavigate(); // Yönlendirme için
    let loggedInUser;
    const handleVerificationSubmit = () => {
        if (userForVerification != null && verificationCode === userForVerificationToken) {
            setShowModalVerificationError(false);
            setShowModalVerificationSuccess(true);
            const user_id = userForVerification;

            fetch(`${process.env.REACT_APP_REQUEST_URL}/api/user-verification/${userForVerification}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ user_id }),
            })
            setTimeout(() => {
                setShowModalVerificationSuccess(false);
                // Ardından kullanıcıyı ana sayfaya yönlendirin
            }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
        }
        else {
            setVerificationModalText('Kod Hatalı');
        }
    }
    // localStorage'a kullanıcıyı kaydetmek ve state'i güncellemek için bu fonksiyonu kullanın
    const handleSetUser = (userData) => {
        setUser(userData); // state'i güncelle
        localStorage.setItem('loggedInUser', JSON.stringify(userData)); // localStorage'a kaydet
        console.log("localStorage'a eklenen kullanıcı:", localStorage.getItem('loggedInUser'));
    };
    function handleLogin() {
        console.log("form", form.values)
        const enteredEmail = form.values.email;// email input değerini al
        const enteredPassword = form.values.password;// password input değerini al

        try {
            fetch(`${process.env.REACT_APP_REQUEST_URL}/api/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ enteredEmail, enteredPassword }),
            })
                .then(response => response.json())
                .then(data => {
                    if (data.user.is_verified === 'false') {//eğer kullanıcı doğrulanmamışsa
                        //console.log("doğrulanmamış",data.user)
                        //kullanıcı doğrulanmadıysa geri döndürecez
                        setShowModalVerificationError(true);
                        if (data.user.user_id) { console.log("kullanıcı"); setUserForVerification(data.user.user_id); }
                        else { console.log("sürücü"); setUserForVerification(data.user.driver_id); }
                        setUserForVerificationToken(data.user.verification_token);
                        return;
                    }
                    if (data.message !== 'User Login Successful' && data.message !== 'Driver Login Successful') {
                        console.log(data.message);
                        setShowModalLoginError(true);
                        setTimeout(() => {
                            setShowModalLoginError(false);
                        }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
                    } else {
                        if (data.message === 'User Login Successful') {
                            loggedInUser = data.user.user_id;
                            handleSetUser(loggedInUser);  // Başarılı giriş yapıldığında bu fonksiyonu kullanın  
                        }
                        else { //sürücünün idsini almak için
                            loggedInUser = data.user.driver_id;
                            handleSetUser(loggedInUser);  // Başarılı giriş yapıldığında bu fonksiyonu kullanın 
                        }
                        setUser(loggedInUser);
                        console.log("giriş yapan : ", loggedInUser);
                        setShowModal(true);
                        setTimeout(() => {
                            setShowModal(false);
                            // Ardından kullanıcıyı ana sayfaya yönlendirin
                            history("/Home");
                        }, 2000);  // Örnek olarak 2 saniye sonra kapatmak için
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                });
        }
        catch {

        }
    }

    const form = useForm({
        initialValues: {
            email: "",
            password: "",
        },

        validate: {
            email: (val) => (/^\S+@\S+$/.test(val) ? null : "Hatalı e-oısta"),
            password: (val) =>
                val.length <= 6
                    ? "şifre kuralları"
                    : null,
        },
    });

    return (
        <div>
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <p>Giriş başarılı!</p>
                        <p>Yönlendiriliyorsunuz...</p>
                    </div>
                </div>
            )}
            {showModalLoginError && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <p>Email ya da şifre yanlış!</p>
                    </div>
                </div>
            )}
            {showModalVerificationSuccess && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <p>Hesabınız Doğrulanıyor...</p>
                    </div>
                </div>
            )}
            {showModalVerificationError && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <p>Hesabınız Doğrulanmamış!</p>
                        <p>Lütfen Mailinizi Kontrol ediniz...</p>
                        <p>{verificationModalText}</p>
                        <input
                            type="text"
                            maxLength="4"
                            placeholder="XXXX"
                            pattern="\d{4}"
                            title="4 basamaklı numara giriniz"
                            className="verification-input"
                            value={verificationCode} // input elemanının değeri
                            onChange={(e) => setVerificationCode(e.target.value)} // Değer değiştiğinde state'i güncelle
                        />
                        <button onClick={handleVerificationSubmit} className="verification-button">Doğrula</button>

                    </div>
                </div>
            )}
            <ForgotPasswordModal isOpen={isModalOpen} onClose={closeModal} />
            <div>
                <Paper
                    radius="md"
                    p="xl"
                    withBorder
                    style={{width: "430px", border: "none" }}
                >
                    <Text size="xl" weight={500}>
                        Hoşgeldiniz...
                    </Text>
                    <Text c="dimmed" style={{ fontSize: "12px", marginTop: "2%" }}>
                        Taşınması gereken yükünüz mü var? Yük taşımak için aracınız mı var?{" "}
                    </Text>

                    <form onSubmit={form.onSubmit(() => { })}>
                        <Stack>
                            <TextInput
                                variant="filled"
                                size="md"
                                style={{ marginTop: "8%" }}
                                required
                                placeholder=" E-posta adresiniz"
                                value={form.values.email}
                                onChange={(event) =>
                                    form.setFieldValue("email", event.currentTarget.value)
                                }
                                error={form.errors.email && "Hatalı e-posta"}
                            />

                            <PasswordInput
                                variant="filled"                               
                                size="md"
                                required
                                placeholder=" Şifreniz"
                                value={form.values.password}
                                onChange={(event) =>
                                    form.setFieldValue("password", event.currentTarget.value)
                                }
                                error={
                                    form.errors.password &&
                                    "şifre kuralları"
                                }
                            />
                        </Stack>

                        <Group position="right" mt="lg">
                            <Anchor
                                onClick={openModal}
                                href="#"
                                size="sm"
                                fw={700}
                            >
                                Şifremi unuttum?
                            </Anchor>


                        </Group>

                        <Group position="apart" mt="xl">
                            <Button onClick={handleLogin} size="md" type="submit" style={{ width: "100%" }}>
                                Giriş
                            </Button>
                        </Group>
                    </form>
                    <Divider
                        c="dimmed"
                        label="ya da"
                        labelPosition="center"
                        my="lg"
                        style={{ marginTop: "10%" }}
                    />

                    <Group grow mb="md" mt="md">
                        {/* <GoogleButton size="md" radius="10px">
                    Google
                </GoogleButton>
                <FacebookButton size="md" radius="10px">
                    Facebook
                </FacebookButton> */}
                    </Group>

                    <Text c="dimmed" size="sm" align="center" mt="10%">
                        Hesabınız yok mu?{" "}
                        <Anchor
                            ml={5}
                            href="/Register"
                            weight={700}
                        >
                            Kayıt ol
                        </Anchor>
                    </Text>
                </Paper>
            </div>
        </div>
    );
}
