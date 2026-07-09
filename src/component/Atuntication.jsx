
import { useEffect, useRef, useState } from 'react'
import '../App.css'
import Loader from './Loader'
import Logo from './Logo'

export default function Atuntication() {
    const Login_style = useRef("")
    const Signup_style = useRef("")
    const notif_style = useRef("")
    const hide_style = useRef("")
    const show_style = useRef("")
    const pending_style = useRef("")
    const pending_style2 = useRef("")
    const Loading_style = useRef("")
    // show_style.current.style.display = "none"
    // hide_style.current.style.display = "block"
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [newUsername, setNewUsername] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [accounts, setAccounts] = useState("")
    const [notif_text, setNotif_text] = useState("")
    const [acces, setAcsses] = useState(false)
    const [hide, setHide] = useState(true)
    const [pending, setPending] = useState(false)
    const [Loading, setLoading] = useState(true)
    const [Show, setShow] = useState("password")






    useEffect(() => {

        setTimeout(() => {
            fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/accounts", {
                method: "GET",

            })
                .then((res) => res.json())
                .then((data) => {
                    setAccounts(data)
                    setLoading(false)
                });
        }, 1000)

    }, [])

    const hide_password = function () {
        if (hide == true) {
            hide_style.current.style.display = "none"
            show_style.current.style.display = "block"
            setHide(false)
            setShow("text")
        } else {
            hide_style.current.style.display = "block"
            show_style.current.style.display = "none"
            setHide(true)
            setShow("password")
        }
    }


    const switching = function () {
        Login_style.current.style.display = "none"
        Signup_style.current.style.display = "flex"
    }

    const switching2 = function () {
        Signup_style.current.style.display = "none"
        Login_style.current.style.display = "flex"
    }

    const login_checking = function (e) {
        e.preventDefault()
        setPending(true)
        pending_style.current.style.display = "block"

        setTimeout(() => {
            accounts.map(item => {
                if (item.username === username && item.password === password) {
                    setNotif_text("ورود با موفقیت انجام شد")
                    setAcsses(true)
                    setPending(false)
                    pending_style.current.style.display = "none"
                    notif_style.current.style.display = "flex"
                    setTimeout(() => {
                        notif_style.current.style.top = "-100px"
                        notif_style.current.style.opacity = "0"
                        notif_style.current.style.transition = "1s all"
                        setTimeout(() => {
                            notif_style.current.style.display = "none"
                            notif_style.current.style.top = "20px"
                            notif_style.current.style.opacity = "1"
                        }, 1000)
                    }, 3000)
                } else {
                    setNotif_text("رمز عبور یا نام کاربری وجود ندارد")
                    setAcsses(false)
                    setPending(false)
                    pending_style.current.style.display = "none"
                    notif_style.current.style.display = "flex"
                    setTimeout(() => {
                        notif_style.current.style.top = "-100px"
                        notif_style.current.style.opacity = "0"
                        notif_style.current.style.transition = "1s all"
                        setTimeout(() => {
                            notif_style.current.style.display = "none"
                            notif_style.current.style.top = "20px"
                            notif_style.current.style.opacity = "1"
                        }, 1000)
                    }, 3000)
                }
            })
        }, 2000)
    }

    const create_checking = function (e) {
        setPending(true)
        pending_style2.current.style.display = "block"
        console.log(accounts)
        setTimeout(() => {
            accounts.map(item => {
                if (item.username !== newUsername && newUsername.length >= 4 && newPassword.length >= 4 && phone.length == 11) {
                    setNotif_text("حساب با موفقیت ساخته شد")
                    setAcsses(true)
                    setPending(false)
                    fetch("https://693eeba012c964ee6b6eb40d.mockapi.io/accounts", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            name: newUsername,
                            username: newUsername,
                            password: newPassword,
                            phone: phone,
                        }),

                    })
                        .then((res) => res.json())
                        .then((data) => console.log("Created:", data));

                    pending_style2.current.style.display = "none"
                    notif_style.current.style.display = "flex"
                    setTimeout(() => {
                        notif_style.current.style.top = "-100px"
                        notif_style.current.style.opacity = "0"
                        notif_style.current.style.transition = "1s all"
                        setTimeout(() => {
                            notif_style.current.style.display = "none"
                            notif_style.current.style.top = "20px"
                            notif_style.current.style.opacity = "1"
                            window.location.reload()
                        }, 1000)
                    }, 3000)
                } else {
                    if (item.username == newUsername) {
                        setNotif_text("این حساب وجود دارد")
                    }else{
                        setNotif_text("لطفا فیلد ها را به درستی وارد کنید")
                    }
                    setAcsses(false)
                    setPending(false)
                    pending_style2.current.style.display = "none"
                    notif_style.current.style.display = "flex"
                    setTimeout(() => {
                        notif_style.current.style.top = "-100px"
                        notif_style.current.style.opacity = "0"
                        notif_style.current.style.transition = "1s all"
                        setTimeout(() => {
                            notif_style.current.style.display = "none"
                            notif_style.current.style.top = "20px"
                            notif_style.current.style.opacity = "1"
                        }, 1000)
                    }, 3000)
                }
            })
        }, 2000)
    }

    useEffect(() => {
        if (!Loading_style.current) return;
        Loading_style.current.style.display = Loading ? "flex" : "none"
    }, [Loading])


    return (
        <div className="Atuntication">
            <div className="notification" ref={notif_style}>
                <p>
                    {notif_text}
                </p>
            </div>
            <form>
                <div className="blureBg" ref={Loading_style}>
                    <Loader />
                </div>
                <div className="login_box" ref={Login_style}>
                    <svg className='icon' xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24">
                        <circle cx={12} cy={12} r={0} fill="currentColor">
                            <animate attributeName="r" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="0;11"></animate>
                            <animate attributeName="opacity" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="1;0"></animate>
                        </circle>
                    </svg>
                    <div className="box_top">
                        <Logo/>
                    </div>
                    <div className="p_tag">
                        <p>( <span onClick={switching}>ایجاد حساب</span> )  <b>ورود به حساب کالایینو</b></p>
                    </div>
                    <br />
                    <div >
                        <div className="inps">
                            <label >نام کاربری</label>
                            <input className='input_style' type="text" name="" onChange={(e) => setUsername(e.target.value)} />
                        </div>
                        <br />
                        <div className="inps">
                            <label >رمز عبور</label>
                            <label className='eye' onClick={hide_password}>
                                <svg className='show' ref={show_style} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                    <path fill="currentColor" d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0"></path>
                                </svg>
                                <svg className='hide' ref={hide_style} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                    <path fill="currentColor" d="M2 5.27L3.28 4L20 20.72L18.73 22l-3.08-3.08c-1.15.38-2.37.58-3.65.58c-5 0-9.27-3.11-11-7.5c.69-1.76 1.79-3.31 3.19-4.54zM12 9a3 3 0 0 1 3 3a3 3 0 0 1-.17 1L11 9.17A3 3 0 0 1 12 9m0-4.5c5 0 9.27 3.11 11 7.5a11.8 11.8 0 0 1-4 5.19l-1.42-1.43A9.86 9.86 0 0 0 20.82 12A9.82 9.82 0 0 0 12 6.5c-1.09 0-2.16.18-3.16.5L7.3 5.47c1.44-.62 3.03-.97 4.7-.97M3.18 12A9.82 9.82 0 0 0 12 17.5c.69 0 1.37-.07 2-.21L11.72 15A3.064 3.064 0 0 1 9 12.28L5.6 8.87c-.99.85-1.82 1.91-2.42 3.13"></path>
                                </svg>
                            </label>
                            <input className='input_style' type={Show} name="" onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <br />
                        <button type='submit' className="submit" onClick={login_checking}>
                            <svg className='pending' ref={pending_style} xmlns="http://www.w3.org/2000/svg" width="30px" height="30px" viewBox="0 0 24 24">
                                <circle cx={4} cy={12} r={3} fill="currentColor">
                                    <animate id="SVGKiXXedfO" attributeName="cy" begin="0;SVGgLulOGrw.end+0.25s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                                </circle>
                                <circle cx={12} cy={12} r={3} fill="currentColor">
                                    <animate attributeName="cy" begin="SVGKiXXedfO.begin+0.1s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                                </circle>
                                <circle cx={20} cy={12} r={3} fill="currentColor">
                                    <animate id="SVGgLulOGrw" attributeName="cy" begin="SVGKiXXedfO.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                                </circle>
                            </svg>
                            {
                                pending === true ? "" : "ورود به کالایینو"
                            }
                        </button>
                    </div>
                    <svg className='back_arrow' xmlns="http://www.w3.org/2000/svg" width="40px" height="40px" viewBox="0 0 1024 1024">
                        <path fill="currentColor" d="M754.8 480H160a32 32 0 1 0 0 64h594.8L521.3 777.3a32 32 0 0 0 45.4 45.4l288-288a32 32 0 0 0 0-45.4l-288-288a32 32 0 1 0-45.4 45.4z"></path>
                    </svg>
                </div>
            </form>

            <div className="sign_up" ref={Signup_style}>
                <svg className='icon' xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" viewBox="0 0 24 24">
                    <circle cx={12} cy={12} r={0} fill="currentColor">
                        <animate attributeName="r" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="0;11"></animate>
                        <animate attributeName="opacity" calcMode="spline" dur="1.2s" keySplines=".52,.6,.25,.99" repeatCount="indefinite" values="1;0"></animate>
                    </circle>
                </svg>
                <div className="box_top">
                </div>
                <div className="p_tag">
                    <p>(<span onClick={switching2}>ورود</span>)  <b>حساب کالایینو خود را ایجاد کنید</b></p>
                </div>
                <br />
                <div >
                    <div className="inps">
                        <label >نام کاربری</label>
                        <input className='input_style' type="text" name="" onChange={(e) => setNewUsername(e.target.value)} />
                    </div>
                    <br />
                    <div className="inps">
                        <label >رمز عبور</label>
                        <label className='eye' onClick={hide_password}>
                            <svg className='show' ref={show_style} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0"></path>
                            </svg>
                            <svg className='hide' ref={hide_style} xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M2 5.27L3.28 4L20 20.72L18.73 22l-3.08-3.08c-1.15.38-2.37.58-3.65.58c-5 0-9.27-3.11-11-7.5c.69-1.76 1.79-3.31 3.19-4.54zM12 9a3 3 0 0 1 3 3a3 3 0 0 1-.17 1L11 9.17A3 3 0 0 1 12 9m0-4.5c5 0 9.27 3.11 11 7.5a11.8 11.8 0 0 1-4 5.19l-1.42-1.43A9.86 9.86 0 0 0 20.82 12A9.82 9.82 0 0 0 12 6.5c-1.09 0-2.16.18-3.16.5L7.3 5.47c1.44-.62 3.03-.97 4.7-.97M3.18 12A9.82 9.82 0 0 0 12 17.5c.69 0 1.37-.07 2-.21L11.72 15A3.064 3.064 0 0 1 9 12.28L5.6 8.87c-.99.85-1.82 1.91-2.42 3.13"></path>
                            </svg>
                        </label>
                        <input className='input_style' type={Show} name="" onChange={(e) => setNewPassword(e.target.value)} />
                    </div>
                    <br />
                    <div className="inps">
                        <label >شماره تلفن</label>
                        <input className='input_style' type="text" name="" onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <br />
                    <button className="submit" onClick={create_checking}>
                        <svg className='pending2' ref={pending_style2} xmlns="http://www.w3.org/2000/svg" width="30px" height="30px" viewBox="0 0 24 24">
                            <circle cx={4} cy={12} r={3} fill="currentColor">
                                <animate id="SVGKiXXedfO" attributeName="cy" begin="0;SVGgLulOGrw.end+0.25s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                            </circle>
                            <circle cx={12} cy={12} r={3} fill="currentColor">
                                <animate attributeName="cy" begin="SVGKiXXedfO.begin+0.1s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                            </circle>
                            <circle cx={20} cy={12} r={3} fill="currentColor">
                                <animate id="SVGgLulOGrw" attributeName="cy" begin="SVGKiXXedfO.begin+0.2s" calcMode="spline" dur="0.6s" keySplines=".33,.66,.66,1;.33,0,.66,.33" values="12;6;12"></animate>
                            </circle>
                        </svg>
                        {
                            pending === true ? "" : " ثبت حساب کالایینو"
                        }
                    </button>
                </div>
                <svg className='back_arrow' xmlns="http://www.w3.org/2000/svg" width="40px" height="40px" viewBox="0 0 1024 1024">
                    <path fill="currentColor" d="M754.8 480H160a32 32 0 1 0 0 64h594.8L521.3 777.3a32 32 0 0 0 45.4 45.4l288-288a32 32 0 0 0 0-45.4l-288-288a32 32 0 1 0-45.4 45.4z"></path>
                </svg>
            </div>
        </div>
    )
}