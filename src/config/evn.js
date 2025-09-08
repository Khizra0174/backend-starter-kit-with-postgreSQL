module.exports = {
port: process.env.PORT || 3000,
databaseUrl: process.env.DATABASE_URL,
env: process.env.NODE_ENV || 'development',
secret_key: process.env.JWT_SECRET,
secret_key_expires_in: process.env.JWT_EXPIRES_IN 
};