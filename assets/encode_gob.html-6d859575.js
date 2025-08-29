import{_ as e,W as p,X as o,a0 as i,Y as n,Z as s,$ as t,a1 as c,C as l}from"./framework-b5ea9e64.js";const u={},r=n("h1",{id:"encode-gob",tabindex:"-1"},[n("a",{class:"header-anchor",href:"#encode-gob","aria-hidden":"true"},"#"),s(" Encode/Gob")],-1),k=n("figure",null,[n("img",{src:"https://public-1308755698.cos.ap-chongqing.myqcloud.com//upload/202508292106543.png",alt:"",tabindex:"0",loading:"lazy"}),n("figcaption")],-1),d=n("p",null,"Go标准库自带的编码库",-1),v=n("hr",null,null,-1),m=n("h2",{id:"简介",tabindex:"-1"},[n("a",{class:"header-anchor",href:"#简介","aria-hidden":"true"},"#"),s(" 简介")],-1),b={href:"https://pkg.go.dev/encoding/gob#Encoder",target:"_blank",rel:"noopener noreferrer"},g={href:"https://pkg.go.dev/encoding/gob#Decoder",target:"_blank",rel:"noopener noreferrer"},f={href:"https://pkg.go.dev/net/rpc",target:"_blank",rel:"noopener noreferrer"},h=c(`<p>正如包介绍所说，gob提供了一个标准库内置的Go类型二进制流式编码方式，其主要被用在了rpc库通信上，当然我们自己也可以拿来用在项目里。</p><h2 id="使用" tabindex="-1"><a class="header-anchor" href="#使用" aria-hidden="true">#</a> 使用</h2><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">package</span> main

<span class="token keyword">import</span> <span class="token punctuation">(</span>
    <span class="token string">&quot;bytes&quot;</span>
    <span class="token string">&quot;encoding/gob&quot;</span>
    <span class="token string">&quot;fmt&quot;</span>
<span class="token punctuation">)</span>

<span class="token keyword">type</span> Peron <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    Name   <span class="token builtin">string</span>
    Age    <span class="token builtin">int</span>
    Salary <span class="token builtin">float64</span>
    Home   <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span>
<span class="token punctuation">}</span>

<span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
    mike <span class="token operator">:=</span> Peron<span class="token punctuation">{</span>
       Name<span class="token punctuation">:</span>   <span class="token string">&quot;mike&quot;</span><span class="token punctuation">,</span>
       Age<span class="token punctuation">:</span>    <span class="token number">18</span><span class="token punctuation">,</span>
       Salary<span class="token punctuation">:</span> <span class="token number">5000</span><span class="token punctuation">,</span>
       Home<span class="token punctuation">:</span>   <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span><span class="token punctuation">{</span><span class="token string">&quot;USA&quot;</span><span class="token punctuation">}</span><span class="token punctuation">,</span>
    <span class="token punctuation">}</span>

    buffer <span class="token operator">:=</span> bytes<span class="token punctuation">.</span><span class="token function">NewBuffer</span><span class="token punctuation">(</span><span class="token boolean">nil</span><span class="token punctuation">)</span>
    err <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>mike<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>

    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mike<span class="token punctuation">,</span> mike<span class="token punctuation">)</span>
    <span class="token keyword">var</span> mikeClone Peron
    err <span class="token operator">=</span> gob<span class="token punctuation">.</span><span class="token function">NewDecoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Decode</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>mikeClone<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>
    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike clone is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mikeClone<span class="token punctuation">,</span> mikeClone<span class="token punctuation">)</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>gob 对外暴露的接口是非常通用的<code>Encoder</code>，<code>decoder</code>流式接口，使用起来非常简单，纯天然兼容Go语言类型，不过也仅支持Go类型。它的使用场景有很多，可以是：</p><ol><li>编码成二进制格式进行数据存储</li><li>rpc网络通信的信息载体</li><li>本地缓存等等</li></ol><h2 id="注意点" tabindex="-1"><a class="header-anchor" href="#注意点" aria-hidden="true">#</a> 注意点</h2><p>不要以为gob是标准库是可以放心大胆的用了，就直接想着用这个来替代json，它的使用有非常多的注意点，建议看完这些再考虑是否大面积使用。</p><h3 id="本地类型无法反序列化到接口" tabindex="-1"><a class="header-anchor" href="#本地类型无法反序列化到接口" aria-hidden="true">#</a> 本地类型无法反序列化到接口</h3><p>如果你序列化的是一个结构体，希望反序列化成一个接口类型，那么不行，因为通信两端必须两方都是接口类型</p><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">package</span> main

<span class="token keyword">import</span> <span class="token punctuation">(</span>
    <span class="token string">&quot;encoding/gob&quot;</span>
    <span class="token string">&quot;fmt&quot;</span>
    <span class="token string">&quot;os&quot;</span>
<span class="token punctuation">)</span>

<span class="token keyword">type</span> User <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    Name <span class="token builtin">string</span>
    Age  <span class="token builtin">int</span>
<span class="token punctuation">}</span>

<span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>

    data <span class="token operator">:=</span> User<span class="token punctuation">{</span>Name<span class="token punctuation">:</span> <span class="token string">&quot;Alice&quot;</span><span class="token punctuation">,</span> Age<span class="token punctuation">:</span> <span class="token number">30</span><span class="token punctuation">}</span>
    file<span class="token punctuation">,</span> <span class="token boolean">_</span> <span class="token operator">:=</span> os<span class="token punctuation">.</span><span class="token function">Create</span><span class="token punctuation">(</span><span class="token string">&quot;data.gob&quot;</span><span class="token punctuation">)</span>
    encoder <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span>file<span class="token punctuation">)</span>
    encoder<span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>data<span class="token punctuation">)</span>
    file<span class="token punctuation">.</span><span class="token function">Close</span><span class="token punctuation">(</span><span class="token punctuation">)</span>

    file<span class="token punctuation">,</span> <span class="token boolean">_</span> <span class="token operator">=</span> os<span class="token punctuation">.</span><span class="token function">Open</span><span class="token punctuation">(</span><span class="token string">&quot;data.gob&quot;</span><span class="token punctuation">)</span>
    decoder <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewDecoder</span><span class="token punctuation">(</span>file<span class="token punctuation">)</span>

    <span class="token keyword">var</span> decodedData <span class="token keyword">interface</span><span class="token punctuation">{</span><span class="token punctuation">}</span>
    err <span class="token operator">:=</span> decoder<span class="token punctuation">.</span><span class="token function">Decode</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>decodedData<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       fmt<span class="token punctuation">.</span><span class="token function">Println</span><span class="token punctuation">(</span><span class="token string">&quot;解码失败:&quot;</span><span class="token punctuation">,</span> err<span class="token punctuation">)</span>
       <span class="token keyword">return</span>
    <span class="token punctuation">}</span>

    <span class="token comment">// 类型断言还原数据</span>
    <span class="token keyword">if</span> user<span class="token punctuation">,</span> ok <span class="token operator">:=</span> decodedData<span class="token punctuation">.</span><span class="token punctuation">(</span>User<span class="token punctuation">)</span><span class="token punctuation">;</span> ok <span class="token punctuation">{</span>
       fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;解码成功: Name=%s, Age=%d\\n&quot;</span><span class="token punctuation">,</span> user<span class="token punctuation">.</span>Name<span class="token punctuation">,</span> user<span class="token punctuation">.</span>Age<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>会有如下错误</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>解码失败: gob: local interface type *interface {} can only be decoded from remote interface type; received concrete type User = struct { Name string; Age int; }
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><p>它识别到了你的结构体是本地类型，不允许你反序列化成any</p><h3 id="通信类型必须双端都注册" tabindex="-1"><a class="header-anchor" href="#通信类型必须双端都注册" aria-hidden="true">#</a> 通信类型必须双端都注册</h3><p>RPC通信双方交换的类型，必须在两端都注册，gob会编码类型信息，如果发现本地类型表里面没有，就无法序列化</p><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">func</span> <span class="token function">init</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
    gob<span class="token punctuation">.</span><span class="token function">Register</span><span class="token punctuation">(</span>remote<span class="token punctuation">.</span>Uer<span class="token punctuation">{</span><span class="token punctuation">}</span><span class="token punctuation">)</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>你的本地类型，只要你代码引用到了都会自动注册。</p><h3 id="只能序列化exported字段" tabindex="-1"><a class="header-anchor" href="#只能序列化exported字段" aria-hidden="true">#</a> 只能序列化Exported字段</h3><p>gob只会序列化导出的字段，如果你嵌套的结构体里面，包含了一个导出的结构体类型，但是里面的字段全是私有的</p><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">type</span> User <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    Name <span class="token builtin">string</span>
    Age  <span class="token builtin">int</span>
    M    Man
<span class="token punctuation">}</span>

<span class="token keyword">type</span> Man <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    n <span class="token builtin">int</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p><strong>那么会直接panic</strong></p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>panic: gob: type main.Man has no exported fields
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><p>对你没看错，不是返回error，而是直接panic，如果你的代码没有做好recover，并且嵌入了某个三方库的类型，而且它恰好包含了某个你不知道的私有结构体，整个程序都会因此直接崩掉</p><h3 id="指针零值会被视为nil" tabindex="-1"><a class="header-anchor" href="#指针零值会被视为nil" aria-hidden="true">#</a> 指针零值会被视为nil</h3><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">package</span> main

<span class="token keyword">import</span> <span class="token punctuation">(</span>
    <span class="token string">&quot;bytes&quot;</span>
    <span class="token string">&quot;encoding/gob&quot;</span>
    <span class="token string">&quot;fmt&quot;</span>

    <span class="token string">&quot;github.com/samber/lo&quot;</span>
<span class="token punctuation">)</span>

<span class="token keyword">type</span> Peron <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    Name   <span class="token builtin">string</span>
    Age    <span class="token builtin">int</span>
    Salary <span class="token builtin">float64</span>
    Home   <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span>
    Wife   <span class="token operator">*</span><span class="token builtin">string</span> <span class="token comment">// 字符串指针</span>
<span class="token punctuation">}</span>

<span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
    mike <span class="token operator">:=</span> Peron<span class="token punctuation">{</span>
       Name<span class="token punctuation">:</span>   <span class="token string">&quot;mike&quot;</span><span class="token punctuation">,</span>
       Age<span class="token punctuation">:</span>    <span class="token number">18</span><span class="token punctuation">,</span>
       Salary<span class="token punctuation">:</span> <span class="token number">5000</span><span class="token punctuation">,</span>
       Home<span class="token punctuation">:</span>   <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span><span class="token punctuation">{</span><span class="token string">&quot;USA&quot;</span><span class="token punctuation">}</span><span class="token punctuation">,</span>
       Wife<span class="token punctuation">:</span>   lo<span class="token punctuation">.</span><span class="token function">ToPtr</span><span class="token punctuation">(</span><span class="token string">&quot;&quot;</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token comment">// 空字符串</span>
    <span class="token punctuation">}</span>

    buffer <span class="token operator">:=</span> bytes<span class="token punctuation">.</span><span class="token function">NewBuffer</span><span class="token punctuation">(</span><span class="token boolean">nil</span><span class="token punctuation">)</span>
    err <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>mike<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>

    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mike<span class="token punctuation">,</span> mike<span class="token punctuation">)</span>
    <span class="token keyword">var</span> mikeClone Peron
    err <span class="token operator">=</span> gob<span class="token punctuation">.</span><span class="token function">NewDecoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Decode</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>mikeClone<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>
    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike clone is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mikeClone<span class="token punctuation">,</span> mikeClone<span class="token punctuation">)</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>在序列化的时候它就已经被当作空值来处理了</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>mike is main.Peron, value: {Name:mike Age:18 Salary:5000 Home:[USA] Wife:0xc000024650}
mike clone is main.Peron, value: {Name:mike Age:18 Salary:5000 Home:[USA] Wife:&lt;nil&gt;}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><p>这样你可能觉得还有点道理，那如果是浮点数呢？比如说经纬度浮点数</p><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">package</span> main

<span class="token keyword">import</span> <span class="token punctuation">(</span>
    <span class="token string">&quot;bytes&quot;</span>
    <span class="token string">&quot;encoding/gob&quot;</span>
    <span class="token string">&quot;fmt&quot;</span>

    <span class="token string">&quot;github.com/samber/lo&quot;</span>
<span class="token punctuation">)</span>

<span class="token keyword">type</span> Peron <span class="token keyword">struct</span> <span class="token punctuation">{</span>
    Name      <span class="token builtin">string</span>
    Age       <span class="token builtin">int</span>
    Salary    <span class="token builtin">float64</span>
    Home      <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span>
    Wife      <span class="token operator">*</span><span class="token builtin">string</span>
    Latitude  <span class="token operator">*</span><span class="token builtin">float64</span>
    Longitude <span class="token operator">*</span><span class="token builtin">float64</span>
<span class="token punctuation">}</span>

<span class="token keyword">func</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token punctuation">{</span>
    mike <span class="token operator">:=</span> Peron<span class="token punctuation">{</span>
       Name<span class="token punctuation">:</span>      <span class="token string">&quot;mike&quot;</span><span class="token punctuation">,</span>
       Age<span class="token punctuation">:</span>       <span class="token number">18</span><span class="token punctuation">,</span>
       Salary<span class="token punctuation">:</span>    <span class="token number">5000</span><span class="token punctuation">,</span>
       Home<span class="token punctuation">:</span>      <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">string</span><span class="token punctuation">{</span><span class="token string">&quot;USA&quot;</span><span class="token punctuation">}</span><span class="token punctuation">,</span>
       Wife<span class="token punctuation">:</span>      lo<span class="token punctuation">.</span><span class="token function">ToPtr</span><span class="token punctuation">(</span><span class="token string">&quot;&quot;</span><span class="token punctuation">)</span><span class="token punctuation">,</span>
       Latitude<span class="token punctuation">:</span>  lo<span class="token punctuation">.</span><span class="token function">ToPtr</span><span class="token punctuation">(</span><span class="token number">0.0</span><span class="token punctuation">)</span><span class="token punctuation">,</span>
       Longitude<span class="token punctuation">:</span> lo<span class="token punctuation">.</span><span class="token function">ToPtr</span><span class="token punctuation">(</span><span class="token number">0.0</span><span class="token punctuation">)</span><span class="token punctuation">,</span>
    <span class="token punctuation">}</span>

    buffer <span class="token operator">:=</span> bytes<span class="token punctuation">.</span><span class="token function">NewBuffer</span><span class="token punctuation">(</span><span class="token boolean">nil</span><span class="token punctuation">)</span>
    err <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>mike<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>

    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mike<span class="token punctuation">,</span> mike<span class="token punctuation">)</span>
    <span class="token keyword">var</span> mikeClone Peron
    err <span class="token operator">=</span> gob<span class="token punctuation">.</span><span class="token function">NewDecoder</span><span class="token punctuation">(</span>buffer<span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Decode</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>mikeClone<span class="token punctuation">)</span>
    <span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
       <span class="token function">panic</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
    <span class="token punctuation">}</span>
    fmt<span class="token punctuation">.</span><span class="token function">Printf</span><span class="token punctuation">(</span><span class="token string">&quot;mike clone is %T, value: %+v\\n&quot;</span><span class="token punctuation">,</span> mikeClone<span class="token punctuation">,</span> mikeClone<span class="token punctuation">)</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>经纬度(0.0, 0.0)是一个绝对有效的值，如果你恰好想用指针来表示，那么你会发现你的值“丢了”</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>mike is main.Peron, value: {Name:mike Age:18 Salary:5000 Home:[USA] Wife:0xc000024650 Latitude:0xc00000a128 Longitude:0xc00000a170}
mike clone is main.Peron, value: {Name:mike Age:18 Salary:5000 Home:[USA] Wife:&lt;nil&gt; Latitude:&lt;nil&gt; Longitude:&lt;nil&gt;}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="性能好吗" tabindex="-1"><a class="header-anchor" href="#性能好吗" aria-hidden="true">#</a> 性能好吗？</h2><p>性能这种东西光说无用，我们直接上基准测试，看代码和数据。</p><div class="language-go line-numbers-mode" data-ext="go"><pre class="language-go"><code><span class="token keyword">package</span> main

<span class="token keyword">import</span> <span class="token punctuation">(</span>
	<span class="token string">&quot;bytes&quot;</span>
	<span class="token string">&quot;encoding/gob&quot;</span>
	<span class="token string">&quot;encoding/json&quot;</span>
	<span class="token string">&quot;fmt&quot;</span>
	<span class="token string">&quot;math/rand&quot;</span>
	<span class="token string">&quot;testing&quot;</span>
	<span class="token string">&quot;time&quot;</span>

	<span class="token string">&quot;github.com/bytedance/sonic&quot;</span>
	<span class="token string">&quot;github.com/vmihailenco/msgpack/v5&quot;</span>
<span class="token punctuation">)</span>

<span class="token comment">// 定义测试数据结构</span>
<span class="token keyword">type</span> User <span class="token keyword">struct</span> <span class="token punctuation">{</span>
	ID        <span class="token builtin">int</span>       <span class="token string">\`json:&quot;id&quot; msgpack:&quot;id&quot;\`</span>
	Name      <span class="token builtin">string</span>    <span class="token string">\`json:&quot;name&quot; msgpack:&quot;name&quot;\`</span>
	Email     <span class="token builtin">string</span>    <span class="token string">\`json:&quot;email&quot; msgpack:&quot;email&quot;\`</span>
	CreatedAt time<span class="token punctuation">.</span>Time <span class="token string">\`json:&quot;created_at&quot; msgpack:&quot;created_at&quot;\`</span>
	Active    <span class="token builtin">bool</span>      <span class="token string">\`json:&quot;active&quot; msgpack:&quot;active&quot;\`</span>
	Balance   <span class="token builtin">float64</span>   <span class="token string">\`json:&quot;balance&quot; msgpack:&quot;balance&quot;\`</span>
<span class="token punctuation">}</span>

<span class="token comment">// 生成随机用户数据</span>
<span class="token keyword">func</span> <span class="token function">generateUsers</span><span class="token punctuation">(</span>count <span class="token builtin">int</span><span class="token punctuation">)</span> <span class="token punctuation">[</span><span class="token punctuation">]</span>User <span class="token punctuation">{</span>
	users <span class="token operator">:=</span> <span class="token function">make</span><span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token punctuation">]</span>User<span class="token punctuation">,</span> count<span class="token punctuation">)</span>
	<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> count<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
		users<span class="token punctuation">[</span>i<span class="token punctuation">]</span> <span class="token operator">=</span> User<span class="token punctuation">{</span>
			ID<span class="token punctuation">:</span>        i <span class="token operator">+</span> <span class="token number">1</span><span class="token punctuation">,</span>
			Name<span class="token punctuation">:</span>      fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;User %d&quot;</span><span class="token punctuation">,</span> i<span class="token operator">+</span><span class="token number">1</span><span class="token punctuation">)</span><span class="token punctuation">,</span>
			Email<span class="token punctuation">:</span>     fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;user%d@example.com&quot;</span><span class="token punctuation">,</span> i<span class="token operator">+</span><span class="token number">1</span><span class="token punctuation">)</span><span class="token punctuation">,</span>
			CreatedAt<span class="token punctuation">:</span> time<span class="token punctuation">.</span><span class="token function">Now</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">.</span><span class="token function">Add</span><span class="token punctuation">(</span><span class="token operator">-</span>time<span class="token punctuation">.</span><span class="token function">Duration</span><span class="token punctuation">(</span>rand<span class="token punctuation">.</span><span class="token function">Intn</span><span class="token punctuation">(</span><span class="token number">365</span><span class="token punctuation">)</span><span class="token punctuation">)</span> <span class="token operator">*</span> <span class="token number">24</span> <span class="token operator">*</span> time<span class="token punctuation">.</span>Hour<span class="token punctuation">)</span><span class="token punctuation">,</span>
			Active<span class="token punctuation">:</span>    rand<span class="token punctuation">.</span><span class="token function">Intn</span><span class="token punctuation">(</span><span class="token number">2</span><span class="token punctuation">)</span> <span class="token operator">==</span> <span class="token number">0</span><span class="token punctuation">,</span>
			Balance<span class="token punctuation">:</span>   rand<span class="token punctuation">.</span><span class="token function">Float64</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">*</span> <span class="token number">10000</span><span class="token punctuation">,</span>
		<span class="token punctuation">}</span>
	<span class="token punctuation">}</span>
	<span class="token keyword">return</span> users
<span class="token punctuation">}</span>

<span class="token comment">// 基准测试函数</span>
<span class="token keyword">func</span> <span class="token function">BenchmarkSerialization</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
	<span class="token comment">// 测试不同数据量</span>
	dataSizes <span class="token operator">:=</span> <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">int</span><span class="token punctuation">{</span><span class="token number">1000</span><span class="token punctuation">,</span> <span class="token number">10000</span><span class="token punctuation">,</span> <span class="token number">100000</span><span class="token punctuation">}</span>

	<span class="token keyword">for</span> <span class="token boolean">_</span><span class="token punctuation">,</span> size <span class="token operator">:=</span> <span class="token keyword">range</span> dataSizes <span class="token punctuation">{</span>
		users <span class="token operator">:=</span> <span class="token function">generateUsers</span><span class="token punctuation">(</span>size<span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;JSON_Encode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token boolean">_</span><span class="token punctuation">,</span> err <span class="token operator">:=</span> json<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;Sonic_Encode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token boolean">_</span><span class="token punctuation">,</span> err <span class="token operator">:=</span> sonic<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;Gob_Encode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token keyword">var</span> buf bytes<span class="token punctuation">.</span>Buffer
				enc <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>buf<span class="token punctuation">)</span>
				err <span class="token operator">:=</span> enc<span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;MsgPack_Encode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token boolean">_</span><span class="token punctuation">,</span> err <span class="token operator">:=</span> msgpack<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>
	<span class="token punctuation">}</span>
<span class="token punctuation">}</span>

<span class="token keyword">func</span> <span class="token function">BenchmarkDeserialization</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
	dataSizes <span class="token operator">:=</span> <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token builtin">int</span><span class="token punctuation">{</span><span class="token number">1000</span><span class="token punctuation">,</span> <span class="token number">10000</span><span class="token punctuation">,</span> <span class="token number">100000</span><span class="token punctuation">}</span>

	<span class="token keyword">for</span> <span class="token boolean">_</span><span class="token punctuation">,</span> size <span class="token operator">:=</span> <span class="token keyword">range</span> dataSizes <span class="token punctuation">{</span>
		users <span class="token operator">:=</span> <span class="token function">generateUsers</span><span class="token punctuation">(</span>size<span class="token punctuation">)</span>

		<span class="token comment">// 准备序列化数据</span>
		jsonData<span class="token punctuation">,</span> <span class="token boolean">_</span> <span class="token operator">:=</span> json<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
		sonicData<span class="token punctuation">,</span> <span class="token boolean">_</span> <span class="token operator">:=</span> sonic<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>

		<span class="token keyword">var</span> gobBuf bytes<span class="token punctuation">.</span>Buffer
		gobEnc <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewEncoder</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>gobBuf<span class="token punctuation">)</span>
		gobEnc<span class="token punctuation">.</span><span class="token function">Encode</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>
		gobData <span class="token operator">:=</span> gobBuf<span class="token punctuation">.</span><span class="token function">Bytes</span><span class="token punctuation">(</span><span class="token punctuation">)</span>

		msgpackData<span class="token punctuation">,</span> <span class="token boolean">_</span> <span class="token operator">:=</span> msgpack<span class="token punctuation">.</span><span class="token function">Marshal</span><span class="token punctuation">(</span>users<span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;JSON_Decode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token keyword">var</span> result <span class="token punctuation">[</span><span class="token punctuation">]</span>User
				err <span class="token operator">:=</span> json<span class="token punctuation">.</span><span class="token function">Unmarshal</span><span class="token punctuation">(</span>jsonData<span class="token punctuation">,</span> <span class="token operator">&amp;</span>result<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;Sonic_Decode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token keyword">var</span> result <span class="token punctuation">[</span><span class="token punctuation">]</span>User
				err <span class="token operator">:=</span> sonic<span class="token punctuation">.</span><span class="token function">Unmarshal</span><span class="token punctuation">(</span>sonicData<span class="token punctuation">,</span> <span class="token operator">&amp;</span>result<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;Gob_Decode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token keyword">var</span> result <span class="token punctuation">[</span><span class="token punctuation">]</span>User
				buf <span class="token operator">:=</span> bytes<span class="token punctuation">.</span><span class="token function">NewBuffer</span><span class="token punctuation">(</span>gobData<span class="token punctuation">)</span>
				dec <span class="token operator">:=</span> gob<span class="token punctuation">.</span><span class="token function">NewDecoder</span><span class="token punctuation">(</span>buf<span class="token punctuation">)</span>
				err <span class="token operator">:=</span> dec<span class="token punctuation">.</span><span class="token function">Decode</span><span class="token punctuation">(</span><span class="token operator">&amp;</span>result<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>

		b<span class="token punctuation">.</span><span class="token function">Run</span><span class="token punctuation">(</span>fmt<span class="token punctuation">.</span><span class="token function">Sprintf</span><span class="token punctuation">(</span><span class="token string">&quot;MsgPack_Decode=%d&quot;</span><span class="token punctuation">,</span> size<span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token keyword">func</span><span class="token punctuation">(</span>b <span class="token operator">*</span>testing<span class="token punctuation">.</span>B<span class="token punctuation">)</span> <span class="token punctuation">{</span>
			<span class="token keyword">for</span> i <span class="token operator">:=</span> <span class="token number">0</span><span class="token punctuation">;</span> i <span class="token operator">&lt;</span> b<span class="token punctuation">.</span>N<span class="token punctuation">;</span> i<span class="token operator">++</span> <span class="token punctuation">{</span>
				<span class="token keyword">var</span> result <span class="token punctuation">[</span><span class="token punctuation">]</span>User

				err <span class="token operator">:=</span> msgpack<span class="token punctuation">.</span><span class="token function">Unmarshal</span><span class="token punctuation">(</span>msgpackData<span class="token punctuation">,</span> <span class="token operator">&amp;</span>result<span class="token punctuation">)</span>
				<span class="token keyword">if</span> err <span class="token operator">!=</span> <span class="token boolean">nil</span> <span class="token punctuation">{</span>
					b<span class="token punctuation">.</span><span class="token function">Fatal</span><span class="token punctuation">(</span>err<span class="token punctuation">)</span>
				<span class="token punctuation">}</span>
			<span class="token punctuation">}</span>
		<span class="token punctuation">}</span><span class="token punctuation">)</span>
	<span class="token punctuation">}</span>
<span class="token punctuation">}</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>结果</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>goos: windows
goarch: amd64
pkg: golearn
cpu: 11th Gen Intel(R) Core(TM) i7-11800H @ 2.30GHz
BenchmarkSerialization
BenchmarkSerialization/JSON_Encode=1000
BenchmarkSerialization/JSON_Encode=1000-16         	    1886	    612071 ns/op
BenchmarkSerialization/Sonic_Encode=1000
BenchmarkSerialization/Sonic_Encode=1000-16        	    4869	    244013 ns/op
BenchmarkSerialization/Gob_Encode=1000
BenchmarkSerialization/Gob_Encode=1000-16          	    5115	    229241 ns/op
BenchmarkSerialization/MsgPack_Encode=1000
BenchmarkSerialization/MsgPack_Encode=1000-16      	    3966	    297808 ns/op
BenchmarkSerialization/JSON_Encode=10000
BenchmarkSerialization/JSON_Encode=10000-16        	     198	   6096757 ns/op
BenchmarkSerialization/Sonic_Encode=10000
BenchmarkSerialization/Sonic_Encode=10000-16       	     278	   4261545 ns/op
BenchmarkSerialization/Gob_Encode=10000
BenchmarkSerialization/Gob_Encode=10000-16         	     355	   3190153 ns/op
BenchmarkSerialization/MsgPack_Encode=10000
BenchmarkSerialization/MsgPack_Encode=10000-16     	     327	   4316431 ns/op
BenchmarkSerialization/JSON_Encode=100000
BenchmarkSerialization/JSON_Encode=100000-16       	      16	  64004156 ns/op
BenchmarkSerialization/Sonic_Encode=100000
BenchmarkSerialization/Sonic_Encode=100000-16      	      30	  36431373 ns/op
BenchmarkSerialization/Gob_Encode=100000
BenchmarkSerialization/Gob_Encode=100000-16        	      45	  25052718 ns/op
BenchmarkSerialization/MsgPack_Encode=100000
BenchmarkSerialization/MsgPack_Encode=100000-16    	      38	  31971308 ns/op
BenchmarkDeserialization
BenchmarkDeserialization/JSON_Decode=1000
BenchmarkDeserialization/JSON_Decode=1000-16       	     862	   1400651 ns/op
BenchmarkDeserialization/Sonic_Decode=1000
BenchmarkDeserialization/Sonic_Decode=1000-16      	    3397	    344001 ns/op
BenchmarkDeserialization/Gob_Decode=1000
BenchmarkDeserialization/Gob_Decode=1000-16        	    6163	    212270 ns/op
BenchmarkDeserialization/MsgPack_Decode=1000
BenchmarkDeserialization/MsgPack_Decode=1000-16    	    2448	    501270 ns/op
BenchmarkDeserialization/JSON_Decode=10000
BenchmarkDeserialization/JSON_Decode=10000-16      	      82	  14697723 ns/op
BenchmarkDeserialization/Sonic_Decode=10000
BenchmarkDeserialization/Sonic_Decode=10000-16     	     372	   3311510 ns/op
BenchmarkDeserialization/Gob_Decode=10000
BenchmarkDeserialization/Gob_Decode=10000-16       	     673	   1859699 ns/op
BenchmarkDeserialization/MsgPack_Decode=10000
BenchmarkDeserialization/MsgPack_Decode=10000-16   	     243	   4851535 ns/op
BenchmarkDeserialization/JSON_Decode=100000
BenchmarkDeserialization/JSON_Decode=100000-16     	       7	 144560900 ns/op
BenchmarkDeserialization/Sonic_Decode=100000
BenchmarkDeserialization/Sonic_Decode=100000-16    	      42	  28476936 ns/op
BenchmarkDeserialization/Gob_Decode=100000
BenchmarkDeserialization/Gob_Decode=100000-16      	      70	  17558089 ns/op
BenchmarkDeserialization/MsgPack_Decode=100000
BenchmarkDeserialization/MsgPack_Decode=100000-16  	      24	  48077071 ns/op
PASS
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>我们能看到的是确实不错，至少整体性能比sonic好。</p><h2 id="结语" tabindex="-1"><a class="header-anchor" href="#结语" aria-hidden="true">#</a> 结语</h2><p>但如果你真的要用RPC通信，我建议使用Protobuf，性能更好，也更通用，如果你追求极致性能，建议你使用flattbuffer，如果你只是想要一个开箱即用，性能还不错go类型二进制编码库，并且以后不会涉及到其它语言的交互，并且能接受上述提到的问题，那么可以使用gob。</p>`,39);function q(y,_){const a=l("ExternalLinkIcon");return p(),o("div",null,[r,k,d,i(" more "),v,m,n("blockquote",null,[n("p",null,[s("Package gob manages streams of gobs - binary values exchanged between an "),n("a",b,[s("Encoder"),t(a)]),s(" (transmitter) and a "),n("a",g,[s("Decoder"),t(a)]),s(" (receiver). A typical use is transporting arguments and results of remote procedure calls (RPCs) such as those provided by "),n("a",f,[s("net/rpc"),t(a)]),s(".")])]),h])}const S=e(u,[["render",q],["__file","encode_gob.html.vue"]]);export{S as default};
