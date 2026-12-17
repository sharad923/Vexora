const { createClient }=require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'selection-posh-powerful-19392.db.redis.io',
        port: 14862
    }
});

module.exports=redisClient



