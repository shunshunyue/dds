"use client"
import Cookies from 'js-cookie'

export const user_token = Cookies.get("token") || (typeof window !== 'undefined' ? localStorage.getItem("token") : "")