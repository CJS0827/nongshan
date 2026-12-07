// Better Auth 的 API（登录、登出、读取 session）都经过这里：/api/auth/*
import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

export const { GET, POST } = toNextJsHandler(auth);
