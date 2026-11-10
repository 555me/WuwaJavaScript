"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MultiTextCsvModule = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LanguageSystem_1 = require("../../../Core/Common/LanguageSystem");
TermConfigByKey_1 = require("../../../Core/Define/ConfigQuery/TermConfigByKey");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
MultiTextDefine_1 = require("./MultiTextDefine");
class MultiTextCsvModule
{
    constructor()
    {
        this.Ude = new Set;
        this.Ade = new Map
    }
    wUy(e)
    {
        return e.replace(/<a href=(?<Term>[^>]+)><\/a>/g, (...e) =>
        {
            var t = e[e.length - 1];
            i = TermConfigByKey_1.configTermConfigByKey.GetConfig(t.Term);
            return i ? `<te href=${i.Id}>${t.Term}</te>` : e[0]
        })
    }
    Pde(e)
    {
        var t = StringUtils_1.StringUtils.ParseCsvContent(e);
        const i = t[MultiTextDefine_1.CSV_LANG_INDEX];
        for (let e = MultiTextDefine_1.CVS_START_INDEX; e < t.length; e++)
        {
            var r = t[e];
            if (!(r.length < 2))
            {
                var s = r[1];
                if (!StringUtils_1.StringUtils.IsBlank(s))
                {
                    const o = new Map;
                    r.forEach((e, t) =>
                    {
                        1 < t && (e = this.wUy(e.replace(/\\n/g, "\n")), o.set(i[t], e ?? "test/NoLocalTextNoLocalTextNoLocalText"))
                    });
                    this.Ade.set(s, o)
                }
            }
        }
    }
    vMd(e, t, i, r)
    {
        var s = StringUtils_1.StringUtils.ParseCsvContent(e);
        const o = s[t];
        for (let e = i; e < s.length; e++)
        {
            var n = s[e];
            if (!(n.length < 2))
            {
                var a = n[r];
                if (!StringUtils_1.StringUtils.IsBlank(a))
                {
                    const l = new Map;
                    n.forEach((e, t) =>
                    {
                        r < t && (e = this.wUy(e.replace(/\\n/g, "\n")), l.set(o[t], e ?? "test/NoLocalTextNoLocalTextNoLocalText"))
                    });
                    this.Ade.set(a, l)
                }
            }
        }
    }
    RegisterTextLocalConfig(e; t = !1)
    {
        var i;
        !t && this.Ude.has(e) || (this.Ude.add(e); i = (t = void 0, puerts_1.$ref)(void 0), UE.KuroStaticLibrary.LoadFileToString(i, e); t = (0, puerts_1.$unref)(i); this.Pde(t))
    }
    RegisterTextLocalConfigWithParam(e; t = !1; i = 1; r = 8; s = 2)
    {
        var o;
        !t && this.Ude.has(e) || (this.Ude.add(e); o = (t = void 0, puerts_1.$ref)(void 0), UE.KuroStaticLibrary.LoadFileToString(o, e); t = (0, puerts_1.$unref)(o); this.vMd(t, i, r, s))
    }
    GetLocalText(e)
    {
        var t = LanguageSystem_1.LanguageSystem.PackageLanguage;
        i = this.Ade.get(e);
        return i && 0 < i.size ? i.get(t) : e
    }
}
exports.MultiTextCsvModule = MultiTextCsvModule;
//# sourceMappingURL=MultiTextCsvModule.js.map
