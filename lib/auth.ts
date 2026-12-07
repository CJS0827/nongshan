// 登录系统（Better Auth）。只有管理员能登录：
// - 网站上没有注册页面，也关闭了注册 API（disableSignUp）
// - 管理员帐号用 `npm run admin:create` 建立
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db, schema } from "@/lib/db";

export const auth = betterAuth({
  // 密钥和网址从 .env.local 读取：BETTER_AUTH_SECRET、BETTER_AUTH_URL
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user: schema.user, session: schema.session, account: schema.account, verification: schema.verification },
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 10,
  },
  user: {
    additionalFields: {
      // input: false = 不能通过 API 自己改成 admin
      role: { type: "string", required: false, defaultValue: "user", input: false },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 登录 7 天后要重新登录
  },
  // nextCookies 让 Server Action 里的登录 / 登出能设置 cookie，必须放在最后
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
