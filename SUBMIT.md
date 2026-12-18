# Build Break Week 1 submission pack — ShipLog
- Title: ShipLog — realtime build journal
- Stack: Convex (ships table, realtime query/mutations, .convex.site hosting) + Sentry (browser SDK wired, DSN pending injection — stated honestly)
- Live URL: pending push to provisioned dev deployment https://hidden-viper-994.convex.site/ (provisioned 2026-12-18; latest 2026-12-18 21:22 CST: health 404 not live, `convex deploy` reached server but 403 on POST /api/get_config_hashes with prior key permissions; provision.py allowedActions expanded with deployment:data:view+deployment:logs:view, untested due egress; guardian retries; not live yet)
- GitHub: not yet pushed (planned public repo ZhangHaozhi001/shiplog-build-break; not a live link, do not submit as-is)
- Luma: registered Zhang Haozhi / 022888@gmail.com
- Description (EN): Log what you shipped today; the feed updates live for everyone via Convex realtime subscriptions. Add and like entries (no public delete); validation on client and server; served from Convex HTTP actions.
- 中文: 记录今天交付了什么，动态通过 Convex 实时订阅对所有人即时更新；可添加/点赞（无公开删除），前后端双重校验，由 Convex HTTP actions 托管。
- Deadline: Week1 2026-12-21 15:59 CST. Temp project expires 5 days after provision — claim ASAP: claim token expires 2026-12-21 16:01 CST, deployment expires 2026-12-23 16:50 CST if unclaimed (claim blocked by +86 SMS, support draft in SUPPORT-DRAFT.md).
- Submit form: buildbreak.sh/submit needs login (Convex account) — precheck pending; if login still blocked, ask organizers via Discord #hackathon / @waynesutton with live URL + repo.
