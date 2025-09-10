module.exports = {
    env: {
        node: true,
        es2023: true,
        jest: true
    },
    extends: ['airbnb-base'],
    rules: {
        'no-underscore-dangle': 'off',
        'no-console': 'off',
        'consistent-return': 'off',
        'no-param-reassign': 'off'
    }
};
