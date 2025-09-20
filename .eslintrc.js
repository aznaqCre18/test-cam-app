module.exports = {
    plugins: ['@typescript-eslint', 'simple-import-sort', 'lodash'],
    extends: [
        'plugin:@typescript-eslint/recommended',
        'airbnb',
        'airbnb-base',
        'next',
        'plugin:prettier/recommended',
        'plugin:@tanstack/eslint-plugin-query/recommended',
    ],
    rules: {
        // defaults
        indent: 'off',
        'no-unused-vars': 'off',
        'no-nested-ternary': 'off',
        'no-param-reassign': ['error', { props: true }],
        'no-continue': 'off',
        'no-empty-function': 'off',
        'linebreak-style': ['error', 'unix'],
        'consistent-return': 'off',
        'no-underscore-dangle': 'off',
        'no-restricted-syntax': [
            'error',
            {
                selector: 'LabeledStatement',
                message:
                    'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.',
            },
            {
                selector: 'WithStatement',
                message:
                    '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
            },
        ],
        quotes: ['error', 'single', { avoidEscape: true }],
        semi: ['error', 'always'],

        // import
        'import/order': 'off',

        // react
        'react-hooks/rules-of-hooks': 'error', // Checks rules of hooks
        'react-hooks/exhaustive-deps': [
            'warn',
            {
                additionalHooks: 'useShallowEffect|useDeepCompareEffect',
            },
        ], // Checks effect dependencies,
        'react/react-in-jsx-scope': 'off',
        'react/no-unused-prop-types': 'off',
        'react/require-default-props': 'off',
        'react/default-props-match-prop-types': 'off',
        'react/jsx-filename-extension': 'off',
        'react/jsx-indent': ['error', 4, { checkAttributes: true }],
        'react/function-component-definition': [
            'error',
            {
                namedComponents: ['function-declaration', 'arrow-function'],
            },
        ],
        'react/jsx-props-no-spreading': 'off',
        'react/no-unstable-nested-components': 'off',
        'react/destructuring-assignment': 'off',
        'react/no-array-index-key': 'off',

        // simple-import-sort
        'simple-import-sort/imports': 'error',
        'simple-import-sort/exports': 'error',

        // import
        'import/extensions': ['off'],

        // typescript
        '@typescript-eslint/no-shadow': 'off',
        '@typescript-eslint/no-unused-vars': ['warn'],
        '@typescript-eslint/no-empty-function': 'off',

        // lodash
        'lodash/import-scope': [2, 'method'],

        // rgb
    },
    globals: {
        'JSX.Element': 'readonly',
        google: 'readonly',
    },
    settings: {
        react: {
            version: 'detect',
        },
    },
    overrides: [
        // override "simple-import-sort" config
        {
            files: ['*.ts', '*.tsx'],
            parserOptions: {
                project: './tsconfig.json',
            },
            rules: {
                'simple-import-sort/imports': [
                    'error',

                    {
                        groups: [
                            // Packages `react` related packages come first.
                            ['^react', '^@?\\w'],
                            // Internal packages.
                            ['^(@|components)(/.*|$)'],
                            // Side effect imports.
                            ['^\\u0000'],
                            // Parent imports. Put `..` last.
                            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                            // Other relative imports. Put same-folder imports and `.` last.
                            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
                            // Style imports.
                            ['^.+\\.?(css)$'],
                        ],
                    },
                ],
            },
        },
        {
            files: ['*_app.tsx'],
            parserOptions: {
                project: './tsconfig.json',
            },
            rules: {
                'simple-import-sort/imports': [
                    'error',
                    {
                        groups: [
                            // Style imports.
                            ['^.+\\.?(css)$'],
                            // Packages `react` related packages.
                            ['^react', '^@?\\w'],
                            // Internal packages.
                            ['^(@|components)(/.*|$)'],
                            // Side effect imports.
                            ['^\\u0000'],
                            // Parent imports. Put `..` last.
                            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                            // Other relative imports. Put same-folder imports and `.` last.
                            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
                        ],
                    },
                ],
            },
        },
    ],
};
