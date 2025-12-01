import path from 'path';

export function engine({ marp }) {
    marp.customDirectives.local.vega = value => {
        if (value === 'true') {
            return {
                script: [
                    { src: 'vega-loader.js' }
                ]
            };
        }
        return {};
    };
}