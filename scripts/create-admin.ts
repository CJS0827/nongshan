// 建立（或重设）管理员帐号。网站上没有注册页面，管理员只能用这个指令建立：
//
//   npm run admin:create -- 你的邮箱@example.com "你的名字"
//
// 之后会请你输入密码（至少 10 个字，输入时不会显示）。
// 如果这个邮箱已经存在，会把它设为管理员并改成新密码。
import { config } from "dotenv";
config({ path: ".env.local" });

async function readPassword(prompt: string): Promise<string> {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const { stdin, stdout } = process;
  if (!stdin.isTTY) throw new Error("请在终端机直接执行，或设定 ADMIN_PASSWORD 环境变量。");
  stdout.write(prompt);
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding("utf8");
  return new Promise((resolve) => {
    let value = "";
    const onData = (ch: string) => {
      if (ch === "\r" || ch === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.off("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (ch === "\u0003") {
        process.exit(1); // Ctrl+C
      } else if (ch === "\u007f" || ch === "\b") {
        value = value.slice(0, -1);
      } else {
        value += ch;
      }
    };
    stdin.on("data", onData);
  });
}

async function main() {
  const [email, name = "Admin"] = process.argv.slice(2);
  if (!email || !email.includes("@")) {
    console.error('用法：npm run admin:create -- 邮箱@example.com "名字"');
    process.exit(1);
  }

  // 载入 .env.local 之后才 import（数据库连接需要 DATABASE_URL）
  const { auth } = await import("../lib/auth");
  const { pool } = await import("../lib/db");
  const ctx = await auth.$context;

  const password = await readPassword("密码（至少 10 个字）：");
  const { minPasswordLength, maxPasswordLength } = ctx.password.config;
  if (password.length < minPasswordLength || password.length > maxPasswordLength) {
    console.error(`密码长度必须在 ${minPasswordLength}–${maxPasswordLength} 个字之间。`);
    process.exit(1);
  }
  const hash = await ctx.password.hash(password);
  const normalized = email.trim().toLowerCase();

  const existing = await ctx.internalAdapter.findUserByEmail(normalized, { includeAccounts: true });
  if (existing) {
    await ctx.internalAdapter.updateUser(existing.user.id, { role: "admin", name });
    if (existing.accounts.some((a) => a.providerId === "credential")) {
      await ctx.internalAdapter.updatePassword(existing.user.id, hash);
    } else {
      await ctx.internalAdapter.linkAccount({
        userId: existing.user.id,
        providerId: "credential",
        accountId: existing.user.id,
        password: hash,
      });
    }
    console.log(`✓ 已更新管理员：${normalized}`);
  } else {
    const user = await ctx.internalAdapter.createUser(
      { email: normalized, name, emailVerified: true, role: "admin" },
      { method: "admin" },
    );
    await ctx.internalAdapter.linkAccount({ userId: user.id, providerId: "credential", accountId: user.id, password: hash });
    console.log(`✓ 已建立管理员：${normalized}`);
  }

  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
