"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoUtil = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
KurotatoDefine_1 = require("./KurotatoDefine");
KurotatoFormulaUtil_1 = require("./KurotatoFormulaUtil");
class KurotatoUtil
{
    static GetPropertyShowValue(t, r)
    {
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t);
        const o = Number(t.Precision);
        e = 10 ** o;
        var a = t => (Math.ceil(t * e) / e).toFixed(o);
        switch (t.ShowType)
        {
            case 2:
                return a(r / 100) + "%";
            case 3:
                return a(r) + "%";
            default:
                return a(r)
        }
    }
    static SetAttrValueColor(t, r, o)
    {
        void 0 !== o && o < r ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_UP)) : void 0 !== o && r < o ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_DOWN)) : t.SetColor(UE.Color.FromHex("#ffffff"))
    }
    static ApplyAttrColor(t, r, o, e)
    {
        e ? t.SetColor(UE.Color.FromHex("#ffffff")) : KurotatoUtil.SetAttrValueColor(t, r, o)
    }
    static WrapAttrValueColor(t, r, o)
    {
        return o < r ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>` : r < o ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>${t}</color>` : t
    }
    static GetItemAttrDisplayList(t; r = !1; o = !0; e = !1)
    {
        var a = [];
        i = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const f of t)
        {
            var u = i.GetEffectById(f);
            if (u && (1 !== u.DisableShow && "ModifyProp" === u.Type))
            {
                var n = String(u.Param1 ?? "");
                u = String(u.Param2 ?? "");
                n = KurotatoUtil.kxp(n, "Prop");
                u = KurotatoUtil.kxp(u, "Amount");
                if (n)
                {
                    n = i.GetPropertyByName(n);
                    if (n)
                    {
                        var u = Number(u) || 0;
                        l = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.ShowName) ?? n.ShowName;
                        c = KurotatoUtil.GetPropertyShowValue(n.Id, Math.abs(u));
                        let t = KurotatoUtil.GD0(u, c, e);
                        !e && r && (t = KurotatoUtil.WrapAttrValueColor(t, u, n.BasicValue));
                        c = o ? l + " " + t : t;
                        a.push(
                        {
                            Icon: n.Icon,
                            Text: c,
                            PropertyId: n.Id
                        })
                    }
                }
            }
        }
        return a
    }
    static GD0(t, r, o)
    {
        return o ? 0 < t ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${r}</color>` : t < 0 ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>-${r}</color>` : r : (0 <= t ? "+" : "-") + r
    }
    static GetItemAttrPreviewList(t)
    {
        return KurotatoUtil.GetItemAttrDisplayList(t, !1, !1, !1).map(t => (
        {
            ...t,
            Text: KurotatoUtil.lSv(t.Text)
        }))
    }
    static lSv(t)
    {
        return `<color=${t.startsWith("-")?KurotatoDefine_1.KUROTATO_COLOR_DOWN:KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>`
    }
    static GetItemAttrLockPreviewList(t)
    {
        var r = [];
        o = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const i of t)
        {
            var e;
            a = o.GetEffectById(i);
            a && 1 !== a.DisableShow && "LockProp" === a.Type && (e = KurotatoUtil.kxp(String(a.Param1 ?? ""), "Prop"); a = KurotatoUtil.kxp(String(a.Param2 ?? ""), "Value"), e) && (e = o.GetPropertyByName(e)) && r.push(
            {
                PropertyId: e.Id,
                LockValue: Number(a) || 0
            })
        }
        return r
    }
    static GetCardDesc(t, r; a = 0; i = 0; u = !1)
    {
        return StringUtils_1.StringUtils.IsEmpty(t) ? "" : (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? ""; r = r.map(t =>
        {
            var r, o, e;
            return t.startsWith("GS") ? (e = Number(t.slice(2)); r = ConfigManager_1.ConfigManager.KurotatoConfig.GetFormulaById(e)?.Precision ?? 0; o = KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(e, a, i); r = 0 < r ? o.toFixed(r) : o.toString(), u && 0 < i ? (e = KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(e, a)) < o ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${r}</color>` : o < e ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>${r}</color>` : r : r) : t.startsWith("TB") ? (o = Number(t.slice(2)), (e = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(o))?.Icon ? `<texture=${e.Icon},0.3/>` : "") : t
        }), StringUtils_1.StringUtils.Format(t, ...r))
    }
    static GetWeaponPropertyDisplayList(t, r; o = 0)
    {
        var e = [];
        a = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = a.GetWeaponGroupConfigByWeaponId(r);
        for (const l of t)
        {
            var u = a.GetPropertyById(l);
            if (u)
            {
                var n = u.WeaponPropertyDesc;
                if (n && !KurotatoUtil.WR0(u.Id, u.WeaponPropertyDescParam, r, o))
                {
                    let t = KurotatoUtil.GetCardDesc(n, u.WeaponPropertyDescParam, r, o, !0);
                    136 === u.Id && i && (n = KurotatoUtil.KR0(i.Type)) && (t += " " + n), e.push(
                    {
                        Icon: u.Icon,
                        Text: t,
                        PropertyId: u.Id
                    })
                }
            }
        }
        return e
    }
    static WR0(t, r, o, e)
    {
        switch (t)
        {
            case 151:
            case 139:
            case 140:
                break;
            default:
                return !1
        }
        t = r[0];
        return !(1 !== r.length || !t?.startsWith("GS")) && (r = Number(t.slice(2)); 0 === KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(r, o, e))
    }
    static KR0(t)
    {
        switch (t)
        {
            case 1:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("KurotatoWeaponType_1") ?? "";
            case 2:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("KurotatoWeaponType_2") ?? "";
            default:
                return ""
        }
    }
    static kxp(t, r)
    {
        return t && t.startsWith(r = r + ":") ? t.slice(r.length) : ""
    }
}
exports.KurotatoUtil = KurotatoUtil;
//# sourceMappingURL=KurotatoUtil.js.map
