module.exports = {
    apps: [{
        name: "next_server",
        script: "pnpm",
        args: "start", // 使用 npm start 命令
        instances: 1,
        exec_mode: "cluster",
        max_memory_restart: "600M",
        restart_delay: 3000,
        log_date_format: "YYYY-MM-DD HH:mm:ss Z",
        env: {
            NODE_ENV: "development",
        },
        env_production: {
            NODE_ENV: "production",
        }
    }],
    deploy: {
        production: {
            user: 'node'
        }
    }
}
