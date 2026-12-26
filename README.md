# 英阅脚手架 ReadScaffold

面向高中英语（译林版必修一至三 12 个单元）Reading 课文的数智化阅读支架网站，
"中学英语教学的数字化应用"课程作业。

## 在线演示地址
- Cloudflare Pages：https://reading-scaffold.3925640289.workers.dev/
- 备用访问地址：https://reading-scaffold.app.workbuddy.host/?sharecode=MEKLTPNWDL

## 主要功能
- 五阶阅读路径：读前激活 → 语言解码 → 语篇结构 → 深度思辨 → 读后输出
- 支架渐隐三档：全支架 / 半支架 / 撤架，可显性切换
- 英式优先朗读（en-GB 神经网络音色优先），支持自选音色与 0.70–1.20 语速
- 核心词汇、长难句、思维问题、参考答案示例、读后简写语法填空
- K-W-L 表、形成性评价统计、学习单与班级记录导出
- 双角色登录（学生 / 教师）、教师工作台与支架内容自定义

## 文件说明
- index.html：页面入口
- styles.css：新粗野风格样式
- data.js：12 个单元的教学内容数据
- answers.js：各阶段参考答案示例
- app.js：交互逻辑与本地存储

## 使用方式
双击 index.html 即可在本机运行，或访问上方在线地址。
纯静态网站，无需后端；账号与学习记录保存在浏览器本地（localStorage）。
