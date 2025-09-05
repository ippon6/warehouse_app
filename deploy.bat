@echo off
echo ========================================
echo 骨商通仓库管理系统 - 自动部署脚本
echo ========================================
echo.

echo [1/4] 添加所有文件到Git...
d:\ProgramFiles\Git\bin\git.exe add .
if %errorlevel% neq 0 (
    echo 错误：添加文件失败
    pause
    exit /b 1
)

echo [2/4] 创建提交...
set /p commit_msg="请输入提交信息（直接回车使用默认信息）: "
if "%commit_msg%"=="" set commit_msg=更新：骨商通仓库管理系统
d:\ProgramFiles\Git\bin\git.exe commit -m "%commit_msg%"
if %errorlevel% neq 0 (
    echo 提示：没有新的更改需要提交
)

echo [3/4] 推送到Gitee...
d:\ProgramFiles\Git\bin\git.exe push origin master
if %errorlevel% neq 0 (
    echo 错误：推送失败，请检查网络连接和权限
    pause
    exit /b 1
)

echo [4/4] 部署完成！
echo.
echo ✅ 代码已成功推送到Gitee仓库
echo 🌐 仓库地址：https://gitee.com/ippon6/warehouse_app
echo 📖 Gitee Pages地址：https://ippon6.gitee.io/warehouse_app
echo.
echo 💡 提示：首次部署后需要在Gitee仓库设置中启用Pages服务
echo.
pause