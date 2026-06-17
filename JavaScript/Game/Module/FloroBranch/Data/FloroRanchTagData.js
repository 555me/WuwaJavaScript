"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchTagData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class FloroRanchTagData
{

    constructor()
    {

        this.d6o = 0;
        this.TRu = void 0;
        this.Lt0 = void 0
    }
    SetTagId(t)
    {

        t !== this.d6o && (this.d6o = t; this.TRu = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchTagConfig(this.d6o); this.Lt0 = void 0)
    }
    SetDynamicParams(t, i, e)
    {

        this.Lt0 = {

            N: t,
            M: i,
            P: e
        }
    }
    get TagId()
    {

        return this.d6o
    }
    get Desc()
    {

        if (!this.TRu) return "";
        var t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.TRu.Name);
        if (!t) return "";
        let i = StringUtils_1.StringUtils.Format(t, ...this.TRu.NameParam);
        const e = this.TRu;
        r = this.Lt0;
        return i = i.replace(/\{ [NnMmPp]\
        }
        /g;
        t =>
        {

            t = t[1].toUpperCase();
            return "N" === t ? r ? r.N.toString() : e.N : "M" === t ? r ? r.M.toString() : e.M : r ? r.P.toString() : e.P
        })
}
}
exports.FloroRanchTagData = FloroRanchTagData;
//# sourceMappingURL=FloroRanchTagData.js.map
