function parseUrlParams(url = window.location.href) {
    //1.获取问号后面的参数字符串
    const queryString =url.split('?')[1]?.split('#')[0] || '';// // 优化1：去掉锚点#后的内容
    if (!queryString) return {};
    console.log(typeof queryString);
    console.log(queryString);
    //2.&分割每一个参数
    const params = {};
    queryString.split('&').forEach(item => {
        if (!item) return;//优化2：跳过空item（比如多余&导致的）
        const [key, value] = item.split('=');
    //3.封装
        if(key) params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
    return params;
}

// 示例1：解析自定义URL
console.log(parseUrlParams('https://test.com?name=张三&age=20&gender=男'));
// 输出：{ name: '张三', age: '20', gender: '男' }

// 示例2：解析无参数的URL
console.log(parseUrlParams('https://test.com'));
// 输出：{}

// 示例3：解析含空值/特殊字符的URL
console.log(parseUrlParams('https://test.com?keyword=js%20%E6%95%99%E7%A8%8B&empty='));
// 输出：{ keyword: 'js 教程', empty: '' }

// 示例4：解析含#的URL
console.log(parseUrlParams('https://test.com?2#'));
