# Convex 手机验证支持邮件草稿（未发送）

收件人：support@convex.dev
备选渠道：Convex Discord #hackathon（convex.dev/community）；Build Break 问题 ping @waynesutton（X）

## English draft

Subject: Phone verification SMS never arrives for +86 numbers — Build Break Week 1 deadline Dec 20 11:59 PM PT

Hello Convex Support,

I'm trying to create a Convex account to enter the Build Break hackathon (Week 1 closes Sunday, Dec 20, 11:59 PM PT). I'm already registered on Luma as Zhang Haozhi (022888@gmail.com), and my app ShipLog is built locally with Convex + Sentry.

Both sign-in paths (Google 022888@gmail.com and GitHub ZhangHaozhi001) lead to mandatory phone verification at auth.convex.dev, but the SMS code never arrives. I have tried two China (+86) mobile numbers multiple times over several hours, including resends. Neither phone received any message, and the page offers no voice-call or alternative verification option.

Could you please help with one of the following?
1. Manually verify / activate my account (022888@gmail.com), or
2. Advise an alternative verification method for +86 numbers, or
3. Confirm whether I may deploy via the temporary agent project (convex.dev/auth.md) and submit that live URL for Build Break Week 1 while my account verification is pending, and claim the project afterwards.

Thank you for your help — the Week 1 deadline is close, so any guidance today would be greatly appreciated.

Best regards,
Zhang Haozhi
022888@gmail.com
GitHub: ZhangHaozhi001

## 中文对照

主题：+86 手机号收不到验证短信——Build Break 第一周 12 月 20 日 23:59 PT 截止

Convex 支持团队您好：

我想注册 Convex 账号参加 Build Break 黑客松（第一周 12 月 20 日周日 23:59 PT 截止）。我已在 Luma 以 Zhang Haozhi（022888@gmail.com）报名，作品 ShipLog 已在本地用 Convex + Sentry 建好。

Google（022888@gmail.com）和 GitHub（ZhangHaozhi001）两种登录都跳到 auth.convex.dev 强制手机验证，但短信验证码始终收不到。我几小时内用两个中国 +86 手机号多次尝试、多次重发，两台手机都没收到任何短信，页面也没有语音通话或其他验证方式。

能否请您帮忙以下任一项？
1. 人工验证/开通我的账号（022888@gmail.com）；或
2. 告知 +86 号码的其他验证方式；或
3. 确认我能否先用临时 agent 项目（convex.dev/auth.md）部署、用该 live URL 提交 Build Break 第一周，之后再认领项目。

第一周截止临近，如能今天得到指引非常感谢。

Zhang Haozhi
022888@gmail.com
GitHub: ZhangHaozhi001

## 可行路径排序（2026-12-18 查）

1. **auth.md 临时云项目（最可行）**：官方 Agent Mode 文档明示——无 Convex 登录时 agent 按 convex.dev/auth.md 注册匿名 agent，拿临时云项目+1 个 dev deployment+自建 deploy key，`npx convex deploy` 上线，*.convex.cloud / *.convex.site 公网可达。项目 5 天过期，认领（claim）后不过期。12-18 部署可覆盖 12-21 15:59 CST 截稿，但评审期可能过期，须尽快认领或向主办确认。风险：buildbreak.sh/submit 登录本身可能仍要 Convex 账号；提交前须实测登录态。
2. **队友账号部署（规则大概率允许）**：Luma 规则 solo 或最多 2 人队、只需一名队员 Luma 报名、每队每周一 app。队友作为第二名队员用其 Convex 账号部署+提交，符合字面规则；Convex 团队邀请需被邀人已有账号接受，我方无账号时邀请协作走不通，须队友全程代部署。FAQ 原文未读到，提交前在 Discord #hackathon 确认。
3. **支持邮件/Discord 人工开通**：官方渠道 support@convex.dev（docs.convex.dev/production/contact 明示 Discord 解决不了的找它）、Discord #hackathon（黑客松官方答疑）、@waynesutton（Build Break 问题）。未查到人工开通先例公开记录，时效不确定，与路径 1 并行。
4. **本地/匿名部署（不满足提交）**：`npx convex dev` 本地后端无账号可用，但官方明示只在本机运行、无公网 URL、不能收 webhook，不满足 live URL 要求。仅作本地联调。

来源：docs.convex.dev/cli/agent-mode、convex.dev/auth.md、docs.convex.dev/production/contact、luma.com/convex-h7da、docs.convex.dev/dashboard/teams/teams
