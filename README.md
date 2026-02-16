# 汪汪之家 (Dog Adoption Platform)

一个基于 Next.js 的全栈狗狗领养平台，旨在帮助流浪狗狗找到温暖的家。

## 🌟 特色功能

- **狗狗浏览**: 浏览所有待领养的狗狗，查看详细资料和照片。
- **状态筛选**: 快速筛选待领养和已领养的狗狗。
- **领养申请**: 在线填写领养申请表单。
- **管理后台**: 管理员查看申请状态，管理狗狗信息。
- **响应式设计**: 完美适配手机、平板和桌面端，风格活泼可爱。

## 🛠️ 技术栈

- **Frontend**: Next.js 14+ (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite (via Prisma ORM)
- **Auth**: NextAuth.js
- **Icons**: Lucide React

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 初始化数据库

```bash
npx prisma db push
npx tsx prisma/seed.ts
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 📝 测试账号

- **管理员**: `admin@example.com` / `password123`

## 🎨 设计风格

项目采用 Warm/Sunshine 主题，使用圆角卡片和暖色调，营造温馨、有爱的氛围。
