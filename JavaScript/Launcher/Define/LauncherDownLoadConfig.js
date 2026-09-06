"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LauncherDownLoadConfig = void 0;
const puerts_1 = require("puerts");
class LauncherDownLoadConfig
{
    constructor(t, e, r, s, o, i, n)
    {
        this.Title = t;
        this.ContentTitle = e;
        this.ContentTitleHd = r;
        this.ContentTitleSd = s;
        this.Content = o;
        this.ContentHd = i;
        this.ContentSd = n
    }
    static GetTableName()
    {
        return LauncherDownLoadConfig._Sr
    }
    static Parse(t)
    {
        var e = (0, puerts_1.$ref)(void 0);
        r = (0, puerts_1.$ref)(void 0);
        if (t.GetString("Title", r) && t.GetString("ContentTitle", e))
        {
            var s = (0, puerts_1.$ref)(void 0);
            if (t.GetString("ContentTitleHD", s))
            {
                var o = (0, puerts_1.$ref)(void 0);
                if (t.GetString("ContentTitleSD", o))
                {
                    var i = (0, puerts_1.$ref)(void 0);
                    if (t.GetString("Content", i))
                    {
                        var n = (0, puerts_1.$ref)(void 0);
                        if (t.GetString("ContentHD", n))
                        {
                            var u = (0, puerts_1.$ref)(void 0);
                            if (t.GetString("ContentSD", u)) return new LauncherDownLoadConfig((0, puerts_1.$unref)(r), (0, puerts_1.$unref)(e), (0, puerts_1.$unref)(s), (0, puerts_1.$unref)(o), (0, puerts_1.$unref)(i), (0, puerts_1.$unref)(n), (0, puerts_1.$unref)(u))
                        }
                    }
                }
            }
        }
    }
}(exports.LauncherDownLoadConfig = LauncherDownLoadConfig)._Sr = "DownLoadTab";
//# sourceMappingURL=LauncherDownLoadConfig.js.map
