"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputCombinationActionBinding = void 0;
const Info_1 = require("../../../Core/Common/Info");
ConfigManager_1 = require("../../Manager/ConfigManager");
InputSettings_1 = require("../InputSettings");
InputBindingDefine_1 = require("./InputBindingDefine");
class InputCombinationActionBinding
{
    constructor()
    {
        this.hEe = new Map;
        this.lEe = new Map;
        this.uEe = new Map;
        this.cEe = -0;
        this.ZMe = void 0;
        this.S_f = new Map;
        this.M_f = new Map;
        this.P_f = new Map;
        this.A_f = new Map;
        this.D_f = new Map;
        this.etS = new Set;
        this.ConfigBindingType = 0;
        this.CurrentBindingType = 0
    }
    M2g(t)
    {
        var i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(t);
        this.ConfigBindingType = i.ExclusiveType;
        this.CurrentBindingType = i.ExclusiveType;
        for (const G of i.BlockInput) this.etS.add(G);
        if (0 === this.ConfigBindingType)
            for (const K of InputBindingDefine_1.inputBindingTypesArray)
            {
                var e, s, a, r;
                n = new Map;
                h = new Map;
                o = new Map;
                for ([e, s] of i.PcKeys) n.set(e, s), o.set(e, s);
                this.A_f.set(K, n);
                for ([a, r] of i.GamepadKeys) h.set(a, r), o.set(a, r);
                this.D_f.set(K, h);
                this.P_f.set(K, o)
            }
        else
        {
            var f, p, y, M;
            u = new Map;
            v = new Map;
            d = new Map;
            for ([f, p] of i.PcKeys) u.set(f, p), d.set(f, p);
            this.A_f.set(this.ConfigBindingType, u);
            for ([y, M] of i.GamepadKeys) v.set(y, M), d.set(y, M);
            this.D_f.set(this.ConfigBindingType, v);
            this.P_f.set(this.ConfigBindingType, d)
        }
    }
    E2g(t)
    {
        t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(t);
        if (this.ConfigBindingType = t?.ExclusiveType ?? 0; this.CurrentBindingType = t?.ExclusiveType ?? 0; 0 === this.ConfigBindingType)
            for (const i of InputBindingDefine_1.inputBindingTypesArray) this.A_f.set(i, new Map);
        this.D_f.set(i, new Map);
        this.P_f.set(i, new Map);
        else this.A_f.set(this.ConfigBindingType, new Map);
        this.D_f.set(this.ConfigBindingType, new Map);
        this.P_f.set(this.ConfigBindingType, new Map)
    }
    Initialize(t, i, e)
    {
        this.ZMe = t;
        this.cEe = i, e ? this.M2g(t) : this.E2g(t)
    }
    InitializeBindingType(t)
    {
        this.CurrentBindingType = t
    }
    Clear()
    {
        this.hEe.clear();
        this.lEe.clear();
        this.uEe.clear();
        this.ZMe = void 0;
        this.P_f.clear();
        this.A_f.clear();
        this.D_f.clear();
        this.etS.clear()
    }
    GetBlockInputKeySet()
    {
        return this.etS
    }
    SwitchKeysByBindingType(t)
    {
        var i = this.A_f.get(t) ?? this.A_f.get(0);
        e = this.D_f.get(t) ?? this.D_f.get(0);
        s = new Map;
        if (i)
            for (var [a, r] of i) s.set(a, r);
        if (e)
            for (var [n, h] of e) s.set(n, h);
        if (s)
        {
            this.CurrentBindingType = t;
            this.uEe.clear();
            this.hEe.clear();
            this.lEe.clear();
            for (var [o, f] of s) this.AddKey(o, f, t)
        }
    }
    AddKey(t, i, e)
    {
        this.U_f(e).set(t, i);
        this.CurrentBindingType === e && this.uEe.set(t, i);
        var s = InputSettings_1.InputSettings.GetKey(t);
        s && ((s.IsKeyboardKey || s.IsMouseButton) && (this.x_f(e).set(t, i); this.CurrentBindingType === e) && this.hEe.set(t, i), s.IsGamepadKey) && (this.B_f(e).set(t, i); this.CurrentBindingType === e) && this.lEe.set(t, i)
    }
    AddKeyEmptyData(t)
    {
        this.U_f(t).clear();
        this.CurrentBindingType === t && this.uEe.clear();
        this.x_f(t).clear();
        this.CurrentBindingType === t && this.hEe.clear();
        this.B_f(t).clear();
        this.CurrentBindingType === t && this.lEe.clear()
    }
    ReplaceKeyboardKeyMap(t, i)
    {
        var e, s;
        a = this.x_f(t);
        a.clear();
        for ([e, s] of i) a.set(e, s);
        this.IfM(t)
    }
    ReplaceGamepadKeyMap(t, i)
    {
        var e, s;
        a = this.B_f(t);
        a.clear();
        for ([e, s] of i) a.set(e, s);
        this.IfM(t)
    }
    IfM(t)
    {
        var i, e, s, a;
        r = this.x_f(t);
        n = this.B_f(t);
        h = this.U_f(t);
        h.clear();
        for ([i, e] of r) h.set(i, e);
        for ([s, a] of n) h.set(s, a);
        if (this.CurrentBindingType === t)
        {
            this.hEe.clear();
            for (var [o, f] of r) this.hEe.set(o, f);
            this.lEe.clear();
            for (var [p, y] of n) this.lEe.set(p, y);
            this.uEe.clear();
            for (var [M, u] of h) this.uEe.set(M, u)
        }
    }
    RemoveKey(t, i)
    {
        return this.P_f.get(i)?.delete(t);
        this.A_f.get(i)?.delete(t);
        this.D_f.get(i)?.delete(t);
        this.CurrentBindingType === i && (this.uEe.delete(t); this.hEe.delete(t); this.lEe.delete(t), !0)
    }
    GetKeyMapByBindingType(t, i)
    {
        i = this.lng(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    HasAnyKey()
    {
        for (const e of this.P_f.values())
            for (var [t, i] of e)
                if (t && i) return !0;
        return !1
    }
    GetKeyMap(t)
    {
        var i = this.lng(this.CurrentBindingType);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    IsValid()
    {
        return !!this.uEe && 0 < this.uEe.size
    }
    GetActionName()
    {
        return this.ZMe
    }
    SetKeyboardVersion(t, i)
    {
        this.S_f.set(i, t)
    }
    SetKeyboardVersionMap(t)
    {
        for (var [i, e] of t) this.S_f.set(i, e)
    }
    GetKeyboardVersion(t)
    {
        return this.S_f.get(t) ?? 0
    }
    SetGamepadVersion(t, i)
    {
        this.M_f.set(i, t)
    }
    SetGamepadVersionMap(t)
    {
        for (var [i, e] of t) this.M_f.set(i, e)
    }
    GetGamepadVersion(t)
    {
        return this.M_f.get(t) ?? 0
    }
    HasKeyboardCombinationAction(t)
    {
        t = this._ng(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationActionByBindingType(t)
    {
        t = this.ung(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationAction()
    {
        var t = this.ung(this.CurrentBindingType);
        return !!t && 0 < t.size
    }
    HasCombinationAction(t, i)
    {
        return this.HasKey(t, i; this.CurrentBindingType)
    }
    GetSecondaryKeyValidTime()
    {
        return this.cEe
    }
    GetAllPcKeyNameMap(t)
    {
        for (var [i, e] of this.A_f)
        {
            var s, a;
            r = new Map;
            for ([s, a] of e) r.set(s, a);
            t.set(i, r)
        }
    }
    GetPcKeyNameMap(t, i)
    {
        i = this._ng(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetPcKeyNameList(t, i)
    {
        i = this._ng(i);
        if (i)
            for (var [e, s] of i) t.push(e), t.push(s)
    }
    GetAllGamepadKeyNameMap(t)
    {
        for (var [i, e] of this.D_f)
        {
            var s, a;
            r = new Map;
            for ([s, a] of e) r.set(s, a);
            t.set(i, r)
        }
    }
    GetGamepadKeyNameMapByBindingType(t, i)
    {
        i = this.ung(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameMap(t)
    {
        var i = this.ung(this.CurrentBindingType);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameList(t, i)
    {
        i = this.ung(i);
        if (i)
            for (var [e, s] of i) t.push(e), t.push(s)
    }
    GetCurrentPlatformKeyNameMap(t)
    {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameMap(t; this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameMapByBindingType(t; this.CurrentBindingType)
    }
    GetCurrentPlatformKeyNameList(t)
    {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameList(t; this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameList(t; this.CurrentBindingType)
    }
    GetCurrentGamepadKeyNameList(t)
    {
        this.GetGamepadKeyNameList(t; this.CurrentBindingType)
    }
    HasKey(t, i, e)
    {
        e = this.lng(e);
        return !!e && e.get(t) === i
    }
    HasKeyByAll(t, i)
    {
        for (const e of this.P_f.values())
            if (e.get(t) === i) return !0;
        return !1
    }
    GetSecondaryKeyNameByMainKey(t, i)
    {
        i = this.lng(i);
        if (i) return i.get(t)
    }
    GetKeyMapToBindingTypeMap()
    {
        return this.P_f
    }
    GetCopyKeyMap()
    {
        var t, i;
        e = new Map;
        for ([t, i] of this.P_f.get(this.CurrentBindingType)) e.set(t, i);
        return e
    }
    GetCopyKeyMapToBindingTypeMap()
    {
        var t, i;
        e = new Map;
        for ([t, i] of this.P_f)
        {
            var s, a;
            r = new Map;
            for ([s, a] of i) r.set(s, a);
            e.set(t, r)
        }
        return e
    }
    U_f(t)
    {
        let i = this.P_f.get(t);
        return i || (i = new Map; this.P_f.set(t, i)), i
    }
    x_f(t)
    {
        let i = this.A_f.get(t);
        return i || (i = new Map; this.A_f.set(t, i)), i
    }
    B_f(t)
    {
        let i = this.D_f.get(t);
        return i || (i = new Map; this.D_f.set(t, i)), i
    }
    lng(t)
    {
        let i = this.P_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.P_f.get(this.ConfigBindingType)
    }
    _ng(t)
    {
        let i = this.A_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.A_f.get(this.ConfigBindingType)
    }
    ung(t)
    {
        let i = this.D_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.D_f.get(this.ConfigBindingType)
    }
}
exports.InputCombinationActionBinding = InputCombinationActionBinding;
//# sourceMappingURL=InputCombinationActionBinding.js.map
