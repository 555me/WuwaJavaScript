"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoUtil = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    KurotatoDefine_1 = require("./KurotatoDefine"),
    KurotatoFormulaUtil_1 = require("./KurotatoFormulaUtil");
class KurotatoUtil {
    static GetPropertyShowValue(t, r) {
        t = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t);
        const e = Number(t.Precision),
            o = 10 ** e;
        var a = t => (Math.ceil(t * o) / o)
            .toFixed(e);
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
        void 0 !== e && e < r ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_UP)) : void 0 !== e &&
            r < e ? t.SetColor(UE.Color.FromHex(KurotatoDefine_1.KUROTATO_COLOR_DOWN)) : t.SetColor(UE.Color
                .FromHex("#ffffff"))
    }
    static WrapAttrValueColor(t, r, e) {
        return e < r ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>` : r < e ?
            `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>${t}</color>` : t
    }
    static GetItemAttrDisplayList(t, r = !1, e = !0, o = !1) {
        var a = [],
            i = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const s of t) {
            var u = i.GetEffectById(s);
            if (u && (1 !== u.DisableShow && "ModifyProp" === u.Type)) {
                var l = String(u.Param1 ?? ""),
                    u = String(u.Param2 ?? ""),
                    l = KurotatoUtil.xxp(l, "Prop"),
                    u = KurotatoUtil.xxp(u, "Amount");
                if (l) {
                    l = i.GetPropertyByName(l);
                    if (l) {
                        var u = Number(u) || 0,
                            n = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(l.ShowName) ?? l.ShowName,
                            c = KurotatoUtil.GetPropertyShowValue(l.Id, Math.abs(u));
                        let t = KurotatoUtil.sD0(u, c, o);
                        !o && r && (t = KurotatoUtil.WrapAttrValueColor(t, u, l.BasicValue));
                        c = e ? "" + t + n : t;
                        a.push({
                            Icon: l.Icon,
                            Text: c,
                            PropertyId: l.Id
                        })
                    }
                }
            }
        }
        return a
    }
    static sD0(t, r, e) {
        return e ? 0 < t ? `<color=${KurotatoDefine_1.KUROTATO_COLOR_UP}>${r}</color>` : t < 0 ?
            `<color=${KurotatoDefine_1.KUROTATO_COLOR_DOWN}>-${r}</color>` : r : (0 <= t ? "+" : "-") + r
    }
    static GetItemAttrPreviewList(t) {
        return KurotatoUtil.GetItemAttrDisplayList(t, !1, !1, !1)
            .map(t => ({
                ...t,
                Text: KurotatoUtil.vhv(t.Text)
            }))
    }
    static vhv(t) {
        return `<color=${t.startsWith("-")?KurotatoDefine_1.KUROTATO_COLOR_DOWN:KurotatoDefine_1.KUROTATO_COLOR_UP}>${t}</color>`
    }
    static GetCardDesc(t, e, o = 0, a = 0, i = !1) {
        if (StringUtils_1.StringUtils.IsEmpty(t)) return "";
        let u = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t) ?? "";
        for (let r = 0; r < e.length; r++) {
            var l, n, c, s = e[r],
                f = `{${r}}`;
            let t = s;
            s.startsWith("GS") ? (c = Number(s.slice(2)), l = ConfigManager_1.ConfigManager.KurotatoConfig
                .GetFormulaById(c)
                ?.Precision ?? 0, n = KurotatoFormulaUtil_1.KurotatoFormulaUtil.GetFormulaResult(c, o, a), l =
                0 < l ? n.toFixed(l) : n.toString(), t = i && 0 < a ? (c = KurotatoFormulaUtil_1
                    .KurotatoFormulaUtil.GetFormulaResult(c, o)) < n ? `<color=#31dea7>${l}</color>` : n < c ?
                `<color=#f53864>${l}</color>` : l : l) : s.startsWith("TB") && (n = Number(s.slice(2)), c =
                ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(n), t = c?.Icon ?
                `<texture=${c.Icon},0.3/>` : ""), u = u.replace(f, t)
        }
        return u
    }
    static GetWeaponPropertyDisplayList(t, r, e = 0) {
        var o = [],
            a = ConfigManager_1.ConfigManager.KurotatoConfig,
            i = a.GetWeaponGroupConfigByWeaponId(r);
        for (const n of t) {
            var u = a.GetPropertyById(n);
            if (u) {
                var l = u.WeaponPropertyDesc;
                if (l && !KurotatoUtil.mR0(u.Id, u.WeaponPropertyDescParam, r, e)) {
                    let t = KurotatoUtil.GetCardDesc(l, u.WeaponPropertyDescParam, r, e, !0);
                    136 === u.Id && i && (l = KurotatoUtil.gR0(i.Type)) && (t += l), o.push({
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
        return !(1 !== r.length || !t?.startsWith("GS")) && (r = Number(t.slice(2)), 0 === KurotatoFormulaUtil_1
            .KurotatoFormulaUtil.GetFormulaResult(r, e, o))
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
