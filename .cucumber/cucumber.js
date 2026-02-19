module.exports = {
    default: {
        require: ['tests/step-definitions/**/*.js'],
        format: [
            'progress-bar',
            'html:test-results/cucumber-report.html',
            '@cucumber/pretty-formatter'
        ],
        formatOptions: { snippetInterface: 'async-await' },
        paths: ['tests/features/**/*.feature'],
        parallel: 2,
        retry: 1,
        retryTagFilter: '@flaky'
    },
    webdriver: {
        require: ['tests/step-definitions/**/*.js'],
        format: ['progress-bar'],
        paths: ['tests/features/**/*.feature']
    }
};
