// 等待页面 HTML 加载完毕后执行
document.addEventListener('DOMContentLoaded', () => {

  // 获取页面上的元素
  const actionBtn = document.getElementById('actionBtn');
  const messageBox = document.getElementById('messageBox');
  const greeting = document.getElementById('greeting');
  const body = document.body;

  // 给按钮绑定点击事件
  actionBtn.addEventListener('click', () => {

    // 1. 显示隐藏的提示信息
    messageBox.classList.remove('hidden');

    // 2. 修改标题文字
    greeting.innerText = "太棒了！你成功触发了 JS！";

    // 3. 随机改变背景颜色 (添加内联样式覆盖原来的 CSS 渐变)
    // 生成随机的色相值
    const randomHue = Math.floor(Math.random() * 360);
    body.style.background = `linear-gradient(135deg, hsl(${randomHue}, 70%, 40%) 0%, hsl(${randomHue + 40}, 70%, 30%) 100%)`;

    // 4. 改完一次后，可以把按钮文字改了
    actionBtn.innerText = "再点一次试试？";
  });
});