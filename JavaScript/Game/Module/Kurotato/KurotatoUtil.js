"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoUtil = void 0;
const MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
ConfigManager_1 = require("../../Manager/ConfigManager");
class KurotatoUtil
{

    static GetEffectDescription(t)
    {

        return t.map(t =>
        {

            return ConfigManager_1.ConfigManager.KurotatoConfig.GetEffectById(t).Desc
        }).join("\n")
    }
    static GetEffectDescriptionLines(t)
    {

        return t.map(t =>
        {

            return ConfigManager_1.ConfigManager.KurotatoConfig.GetEffectById(t).Desc
        })
    }
    static GetPropertyShowValue(t, r)
    {

        return 2 !== ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t).ShowType ? r.toString() : (r / 100).toFixed(0) + "%"
    }
    static GetItemAttrDisplayList(t)
    {

        var r = [];
        e = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const u of t)
        {

            var a, i, n;
            o = e.GetEffectById(u);
            o && "ModifyProp" === o.Type && (a = String(o.Param1 ?? ""); o = String(o.Param2 ?? ""); a = KurotatoUtil.IPp(a, "Prop"); o = KurotatoUtil.IPp(o, "Amount"), a) && (a = e.GetPropertyByName(a)) && (i = 0 <= (o = Number(o) || 0) ? "+" : ""; n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(a.ShowName) ?? a.ShowName; o = KurotatoUtil.GetPropertyShowValue(a.Id, Math.abs(o)), r.push(
            {

                Icon: a.Icon,
                Text: i + o + n
            }))
        }
        return r
    }
    static GetCardDesc(t, r)
    {

        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? ""
    }
    static IPp(t, r)
    {

        return t && t.startsWith(r = r + ":") ? t.slice(r.length) : ""
    }
}
exports.KurotatoUtil = KurotatoUtil;
//# sourceMappingURL=KurotatoUtil.js.map
