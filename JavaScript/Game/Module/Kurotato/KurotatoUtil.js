"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoUtil = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    KurotatoDefine_1 = require("./KurotatoDefine"),
    KurotatoFormulaUtil_1 = require("./KurotatoFormulaUtil");
class KurotatoUtil {
    static GetEffectDescription(t) {
        return t.map(t => {
            return ConfigManager_1.ConfigManager.KurotatoConfig.GetEffectById(t).Desc
        }).join("\n")
    }
    static GetEffectDescriptionLines(t) {
        return t.map(t => {
            return ConfigManager_1.ConfigManager.KurotatoConfig.GetEffectById(t).Desc
        })
    }
    static GetPropertyShowValue(t, r) {
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t);
        const e = Number(t.Precision),
            o = 10 ** e;
        var a = t => (Math.ceil(t * o) / o).toFixed(e);
        switch (t.ShowType) {
            case 2:
                return a(r / 100) + "%";
            case 3:
                return a(r) + "%";
            default:
                return a(r)
        }
    }
    static SetAttrValueColor(t, r, e) {
        void 0 !== e && e < r ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_UP)) : void 0 !== e && r < e ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_DOWN)) : t.SetColor(UE.Color.FromHex("#ffffff"))
    }
    static WrapAttrValueColor(t, r, e) {
        return e < r ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>` : r < e ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>${t}</color>` : t
    }
    static GetItemAttrDisplayList(t, r = !1, e = !0, o = !1) {
        var a = [],
            i = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const f of t) {
            var u = i.GetEffectById(f);
            if (u && (1 !== u.DisableShow && "ModifyProp" === u.Type)) {
                var n = String(u.Param1 ?? ""),
                    u = String(u.Param2 ?? ""),
                    n = KurotatoUtil.xxp(n, "Prop"),
                    u = KurotatoUtil.xxp(u, "Amount");
                if (n) {
                    n = i.GetPropertyByName(n);
                    if (n) {
                        var u = Number(u) || 0,
                            l = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.ShowName) ?? n.ShowName,
                            c = KurotatoUtil.GetPropertyShowValue(n.Id, Math.abs(u));
                        let t = KurotatoUtil.sD0(u, c, o);
                        !o && r && (t = KurotatoUtil.WrapAttrValueColor(t, u, n.BasicValue));
                        c = e ? "" + t + l : t;
                        a.push({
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
    static sD0(t, r, e) {
        return e ? 0 < t ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${r}</color>` : t < 0 ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>-${r}</color>` : r : (0 <= t ? "+" : "-") + r
    }
    static GetItemAttrPreviewList(t) {
        return KurotatoUtil.GetItemAttrDisplayList(t, !1, !1, !1).map(t => ({
            ...t,
            Text: KurotatoUtil.vhv(t.Text)
        }))
    }
    static vhv(t) {
        return `<color=${t.startsWith("-")?KurotatoDefine_1.KUROTATO_COLOR_DOWN:KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>`
    }
    static GetCardDesc(t, e, o = 0, a = 0, i = !1) {
        let u = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? "";
        for (let r = 0; r < e.length; r++) {
            var n, l, c, f = e[r],
                s = `{${r}}`;
            let t = f;
            f.startsWith("GS") ? (c = Number(f.slice(2)), n = ConfigManager_1.ConfigManager.KurotatoConfig.GetFormulaById(c)?.Precision ?? 0, l = KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(c, o, a), n = 0 < n ? l.toFixed(n) : l.toString(), t = i && 0 < a ? (c = KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(c, o)) < l ? `<color=#31dea7>${n}</color>` : l < c ? `<color=#f53864>${n}</color>` : n : n) : f.startsWith("TB") && (l = Number(f.slice(2)), c = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(l), t = c?.Icon ? `<texture=${c.Icon},0.3/>` : ""), u = u.replace(s, t)
        }
        return u
    }
    static GetWeaponPropertyDisplayList(t, r, e = 0) {
        var o = [],
            a = ConfigManager_1.ConfigManager.KurotatoConfig,
            i = a.GetWeaponGroupConfigByWeaponId(r);
        for (const l of t) {
            var u = a.GetPropertyById(l);
            if (u) {
                var n = u.WeaponPropertyDesc;
                if (n && !KurotatoUtil.mR0(u.Id, u.WeaponPropertyDescParam, r, e)) {
                    let t = KurotatoUtil.GetCardDesc(n, u.WeaponPropertyDescParam, r, e, !0);
                    136 === u.Id && i && (n = KurotatoUtil.gR0(i.Type)) && (t += n), o.push({
                        Icon: u.Icon,
                        Text: t,
                        PropertyId: u.Id
                    })
                }
            }
        }
        return o
    }
    static mR0(t, r, e, o) {
        switch (t) {
            case 151:
            case 139:
            case 140:
                break;
            default:
                return !1
        }
        t = r[0];
        return !(1 !== r.length || !t?.startsWith("GS")) && (r = Number(t.slice(2)), 0 === KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(r, e, o))
    }
    static gR0(t) {
        switch (t) {
            case 1:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("KurotatoWeaponType_1") ?? "";
            case 2:
                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew("KurotatoWeaponType_2") ?? "";
            default:
                return ""
        }
    }
    static xxp(t, r) {
        return t && t.startsWith(r = r + ":") ? t.slice(r.length) : ""
    }
}
exports.KurotatoUtil = KurotatoUtil;
//# sourceMappingURL=KurotatoUtil.js.map