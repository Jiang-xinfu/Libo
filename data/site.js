// 网站要显示的"内容"，全都集中在这里。
// 想改标题、改文案、加作品？只动这个文件，组件代码一个字都不用碰。
// 这就是"数据与界面分离"：组件只管"怎么显示"，site.js 只管"显示什么"。
//
// 埋了一颗模块 5 的种子：现在这些值写死在文件里；等后端登场，
// 它们可以改成从网络接口实时取——而组件那边照样一个字都不用动。

export const home = {
  heroTitle: "sb郭沛汶",
  heroSubtitle: "sb郭沛汶sb郭沛汶",
  featuredWork: {
    kicker: "sb郭沛汶",
    title: "sb郭沛汶",
    copy: "sb郭沛汶",
    linkLabel: "sb郭沛汶",
  },
  identity: {
    motto: "9191991919199191",
    learning: "13131313313",
  },
};

export const textLab = {
  heroTitle: "78877878787",
  heroSubtitle: "67676767676767676767",
};
