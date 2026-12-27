// 样板数据取自已部署站点对应的项目和追番配置。
const indexData = {
  "projects": [
    {
      "id": "1",
      "title": "仿B站弹幕视频站-前端",
      "description": "软件构件与中间件技术",
      "detailedDescription": "本项目为为【仿Bilibili】的前端，项目采用前后端分离设计\n实现了用户认证；视频播放；弹幕发送和滚动等功能\n基于Vue.js框架，结合Element UI组件库构建了美观且交互性强的用户界面。弹幕功能通过自定义Barrage类实现多轨道弹幕的动态渲染与轨迹管理，提升用户体验。通过RESTful API与后端高效通信，利用本地存储管理用户状态",
      "technologies": [
        "Vue.js",
        "Element UI",
        "JavaScript",
        "Less",
        "Axios"
      ],
      "image": "/assets/project/bilibili_vue.webp",
      "githubUrl": "https://github.com/BlackCoder0/bilibili_vue",
      "giteeUrl": "https://gitee.com/code-liang/1215bilibili",
      "status": "completed",
      "category": "前后端分离项目"
    },
    {
      "id": "2",
      "title": "仿B站弹幕视频站-后端",
      "description": "软件构件与中间件技术",
      "detailedDescription": "本项目为为【仿Bilibili】的后端，项目采用前后端分离设计\n实现了用户点赞、评论；管理、用户系统等功能。\n采用Spring Boot+MyBatis实现数据持久化，支持用户、视频、评论、弹幕的增删改查，并通过自定义WebConfig实现跨域资源共享（CORS），保障前后端分离架构下的安全与灵活性。",
      "technologies": [
        "Spring Boot",
        "Spring MVC",
        "MyBatis",
        "MySQL",
        "Maven"
      ],
      "image": "from-pink-400 via-pink-300 to-white",
      "githubUrl": "https://github.com/BlackCoder0/bilibili_web",
      "giteeUrl": "https://gitee.com/code-liang/1215bilibili_web",
      "status": "completed",
      "category": "前后端分离项目"
    },
    {
      "id": "3",
      "title": "myDiary日记软件",
      "description": "安卓开发",
      "detailedDescription": "本项目是一款基于Android的日记应用，实现《你的名字》电影内的日记创建、编辑、浏览与管理。极其内容维度管理和消失动画\n利用高德SDK集成，通过高德地图与定位服务实现地理位置标注等功能。",
      "technologies": [
        "Android原生开发（Java）",
        "高德地图与定位SDK",
        "Gradle"
      ],
      "image": "/assets/project/mydiary.webp",
      "demoUrl": "【《你的名字》日记软件复刻-安卓课设展示】 https://www.bilibili.com/video/BV1wdEYzfEYd/?share_source=copy_web&vd_source=01f661ab4de21d2681871c419ca383e9",
      "githubUrl": "https://github.com/BlackCoder0/myDiary",
      "giteeUrl": "https://gitee.com/code-liang/myDiary",
      "status": "completed",
      "category": "安卓原生开发"
    },
    {
      "id": "4",
      "title": "大学学生管理系统",
      "description": "javaweb课程设计",
      "detailedDescription": "本项目为基于JavaWeb的学生选课与管理系统，采用MVC架构，通过JSP页面进行前端展示，Servlet负责业务逻辑处理，结合JDBC实现与后端数据库的高效交互。\n项目注重模块化设计，涵盖学生、教师、课程、班级等多维度管理，支持用户认证、权限分级、数据分页与动态查询，提升了系统的可扩展性与安全性",
      "technologies": [
        "Java",
        "Servlet",
        "JDBC",
        "MySQL"
      ],
      "image": "/assets/project/stusym.webp",
      "githubUrl": "https://github.com/BlackCoder0/Wuyi_StuSym",
      "giteeUrl": "https://gitee.com/code-liang/wuyi_stusym",
      "status": "completed",
      "category": "javaweb+数据库"
    },
    {
      "id": "5",
      "title": "方舟粒子特效模拟",
      "description": "《明日方舟》官网特效模拟",
      "detailedDescription": "本项目是明日方舟为主题的静态网页展示平台，复刻其官网的粒子特效效果，并在其基础上拓展以实现更丰富的交互\n项目经cloudflare静态部署，可直接访问，响应式设计使得移动端体验友好\n上线三个月以后破10w浏览",
      "technologies": [
        "HTML",
        "JavaScript"
      ],
      "image": "/assets/project/arkpoints.png",
      "demoUrl": "arkpoints.top",
      "githubUrl": "https://github.com/BlackCoder0/Arknights-FlowingPoints",
      "giteeUrl": "https://gitee.com/code-liang/arknights-flowing-points",
      "status": "completed",
      "category": "静态网站"
    },
    {
      "id": "6",
      "title": "MadokaRunes工具站",
      "description": "《魔法少女小圆》同人工具站",
      "detailedDescription": "本项目是以魔法少女小圆为主题的前端可视化网站，前端基于Vue 3+Vite，实现高效的组件化开发与热模块替换。\n项目通过响应式数据驱动地图、路径与交互动画，动态绘制角色行动轨迹，并通过精细的CSS保证多端适配和视觉一致性。\n字体生成器支持用户自定义字体大小和颜色，并通过 HTML5 canvas将转换后的文本渲染为图片，实现一键导出无背景字体截图",
      "technologies": [
        "Vue 3",
        "JavaScript"
      ],
      "image": "/assets/project/MadokaRunes.png",
      "demoUrl": "madorunes.cn",
      "githubUrl": "https://github.com/BlackCoder0/Madoka-Runes",
      "giteeUrl": "https://gitee.com/code-liang/Madoka-Runes",
      "status": "completed",
      "category": "Vue静态网站"
    },
    {
      "id": "7",
      "title": "晓雨",
      "description": "个人网站喵~",
      "detailedDescription": "你所在的这个网站",
      "technologies": [
        "Vue",
        "Next.js",
        "three.js"
      ],
      "image": "/assets/logo/正方形.webp",
      "demoUrl": "www.coderains.cn",
      "githubUrl": "https://github.com/BlackCoder0/CodeHome",
      "giteeUrl": "https://gitee.com/code-liang/codehome",
      "status": "in-progress",
      "category": "前端综合网站"
    }
  ],
  "anime": {
    "喜欢的番剧": [
      {
        "id": 9717,
        "note": "魔法少女小圆"
      },
      {
        "id": 51928,
        "note": "某科学的超电磁炮S"
      },
      {
        "id": 79227,
        "note": "游戏人生"
      },
      {
        "id": 120925,
        "note": "夏洛特"
      },
      {
        "id": 428735,
        "note": "BanG Dream! It's MyGO!!!!!"
      },
      {
        "id": 431767,
        "note": "GIRLS BAND CRY"
      },
      {
        "id": 509986,
        "note": "末日后酒店"
      },
      {
        "id": 29648,
        "note": "中二病也要谈恋爱！"
      }
    ],
    "2026年1月": [
      {
        "id": 604826,
        "note": "超时空辉夜姬！"
      },
      {
        "id": 515759,
        "note": "葬送的芙莉莲 第二季"
      },
      {
        "id": 548818,
        "note": "金牌得主 第二季"
      },
      {
        "id": 443831,
        "note": "Fate/strange Fake"
      },
      {
        "id": 565802,
        "note": "辉夜大小姐想让我告白 通往大人的阶梯"
      },
      {
        "id": 493016,
        "note": "异国日记"
      }
    ],
    "2025年7月": [
      {
        "id": 467930,
        "note": "青春猪头少年不做圣诞服女郎的梦"
      },
      {
        "id": 524707,
        "note": "我怎么可能成为你的恋人，不行不行！(※不是不可能！？)"
      },
      {
        "id": 510256,
        "note": "与游戏中心的少女异文化交流的故事"
      },
      {
        "id": 506677,
        "note": "Silent Witch 沉默魔女的秘密"
      },
      {
        "id": 501614,
        "note": "Bad Girl 不良少女"
      },
      {
        "id": 513345,
        "note": "薰香花朵凛然绽放"
      }
    ],
    "2025年4月": [
      {
        "id": 485936,
        "note": "mono女孩"
      },
      {
        "id": 395493,
        "note": "男女之间的友情存在吗？（不，不存在!!）"
      },
      {
        "id": 506258,
        "note": "乡下大叔成为剑圣"
      },
      {
        "id": 509986,
        "note": "末日后酒店"
      }
    ]
  }
};
