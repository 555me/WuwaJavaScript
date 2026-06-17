"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoFormulaUtil = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PERMYRIAD_RATIO = 1e4,
    weaponBasicPropertyMap = new Map([
        [220, t => t.AttackSpeedBasic],
        [136, t => t.Attr136Basic],
        [139, t => t.Attr139Basic],
        [140, t => t.Attr140Basic],
        [151, t => t.Attr151Basic]
    ]);
class KurotatoFormulaUtil {
    static GetFormulaResult(t, r = 0, a = 0) {
        var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetFormulaById(t);
        if (!e) return 0;
        let i = 0;
        switch (e.Type) {
            case 1:
                i = this.zJp(e, r, a);
                break;
            case 2:
                i = this.en0(e, r);
                break;
            case 3:
                i = this.tn0(e, r, a);
                break;
            case 4:
                i = this.in0(e, r, a);
                break;
            case 5:
                i = this.QU0(e, r, a);
                break;
            case 6:
                i = this.V30(e, r, a);
                break;
            default:
                return 0
        }
        var t = this.rn0(i, e),
            R = 10 ** e.Precision;
        return Math.ceil(t * R) / R
    }
    static rn0(t, r) {
        var a = r.LimitType;
        let e = t;
        return 1 !== a && 3 !== a || (e = Math.min(e, r.UpperLimit)), e = 2 !== a && 3 !== a ? e : Math.max(e, r
            .LowerLimit)
    }
    static GetAttr(t) {
        return ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerPropertyValue(t)
    }
    static XU0(t, r) {
        r = this.ln0(r);
        return r ? r.GetSkillComp()
            ?.AttrSet_?.Attrs_?.Get(t) ?? 0 : 0
    }
    static zJp(t, r, a) {
        r = this.on0(t.Prop1, r, a) + this.on0(t.Prop2, r, a) + this.on0(t.Prop3, r, a);
        return 0 === t.ParamInt1 ? r : r / t.ParamInt1
    }
    static on0(t, r, a) {
        if (!t) return 0;
        var e = t.indexOf(":");
        if (e < 0) return 0;
        var i = t.substring(0, e),
            t = t.substring(e + 1),
            e = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyByPropertyVarName(i);
        if (!e) return 0;
        var R = e.Id;
        switch (t) {
            case "R":
                return this.GetAttr(R);
            case "W":
                return this.XU0(R, a);
            case "WB":
                return this.an0(R, r);
            default:
                return 0
        }
    }
    static an0(t, r) {
        var a = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t)
            ?.KSCBasePropertyVarName;
        return a && (r = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponConfigByWeaponId(r)) ? (t =
            weaponBasicPropertyMap.get(t)) ? t(r) : (t = ConfigManager_1.ConfigManager.KurotatoConfig
            .GetBaseProperty(r.BasicProperty)) ? t[a] ?? 0 : 0 : 0
    }
    static ln0(t) {
        var r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        if (r?.WeaponKscEntityMap) return r.WeaponKscEntityMap.get(t)
    }
    static en0(t, r) {
        var a = t.ParamInt1 / PERMYRIAD_RATIO,
            e = t.ParamInt2 / PERMYRIAD_RATIO,
            i = t.ParamInt3 / PERMYRIAD_RATIO,
            R = t.ParamInt4 / PERMYRIAD_RATIO,
            s = t.ParamInt5 / PERMYRIAD_RATIO,
            _ = t.ParamInt6 / PERMYRIAD_RATIO,
            n = t.ParamInt7 / PERMYRIAD_RATIO,
            o = t.ParamInt8,
            t = t.ParamInt9,
            u = t => this.GetAttr(t) + this.an0(t, r),
            M = u(7),
            A = u(2),
            l = u(21),
            I = u(120),
            c = u(121),
            p = u(122),
            h = u(123),
            T = u(124),
            v = u(125),
            P = u(126),
            E = u(127),
            O = u(128),
            g = u(129),
            D = u(130),
            Y = u(131),
            u = u(132),
            l = 1 + l / PERMYRIAD_RATIO;
        return (M * l * a + A * l * e + I * (l + v / PERMYRIAD_RATIO) * i + c * (l + P / PERMYRIAD_RATIO) * R + p *
            (l + E / PERMYRIAD_RATIO) * s + h * (l + O / PERMYRIAD_RATIO) * _ + T * l * n) * (1 + ((1 + D /
            PERMYRIAD_RATIO) * (1 + u / PERMYRIAD_RATIO) - 1) * o) * (1 + ((1 + g / PERMYRIAD_RATIO) * (1 + Y /
            PERMYRIAD_RATIO) - 1) * t)
    }
    static tn0(t, r, a) {
        var e = this.on0(t.Prop1, r, a),
            t = this.on0(t.Prop2, r, a);
        return e / Math.max(1 + t / PERMYRIAD_RATIO, this._n0)
    }
    static in0(t, r, a) {
        return this.on0(t.Prop1, r, a) * (1 + this.on0(t.Prop2, r, a) / PERMYRIAD_RATIO)
    }
    static QU0(t, r, a) {
        return this.on0(t.Prop1, r, a) * t.ParamInt1 / PERMYRIAD_RATIO
    }
    static V30(t, r, a) {
        var e = this.on0(t.Prop1, r, a);
        return 0 === t.ParamInt1 ? e : e * (1 + this.on0(t.Prop2, r, a) / t.ParamInt1)
    }
}(exports.KurotatoFormulaUtil = KurotatoFormulaUtil)
._n0 = .1;
//# sourceMappingURL=KurotatoFormulaUtil.js.map
