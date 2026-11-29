"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputCombinationAxisBinding = void 0;
const Info_1 = require("../../../Core/Common/Info");
InputSettings_1 = require("../InputSettings");
class InputCombinationAxisBinding
{
    constructor()
    {
        this.Mne = 0;
        this.hEe = new Map;
        this.lEe = new Map;
        this.uEe = new Map;
        this.sEe = void 0;
        this.Lo = void 0;
        this.aEe = 0;
        this.SecondaryKeyScaleMap = void 0;
        this.S_f = new Map;
        this.M_f = new Map;
        this.lmS = new Set;
        this.P_f = new Map;
        this.A_f = new Map;
        this.D_f = new Map;
        this.k_f = new Map;
        this.CurrentBindingType = 0
    }
    Initialize(t)
    {
        this.Mne = t.Id;
        this.sEe = t.AxisName;
        this.Lo = t;
        this.aEe = this.Lo.AxisType;
        this.CurrentBindingType = this.Lo.ExclusiveType;
        var i, e, s, h, r, a, o, n, p, f;
        u = this.U_f(this.Lo.ExclusiveType);
        M = this.x_f(this.Lo.ExclusiveType);
        y = this.B_f(this.Lo.ExclusiveType);
        v = this.q_f(this.Lo.ExclusiveType);
        for ([i, e] of t.PcKeyMap) M.set(i, e), u.set(i, e);
        for ([s, h] of t.GamepadKeyMap) y.set(s, h), u.set(s, h);
        for ([r, a] of t.SecondaryKeyScaleMap) v.set(r, a);
        this.uEe = u;
        this.SecondaryKeyScaleMap = v;
        for ([o, n] of t.KeyboardVersionMap) this.S_f.set(o, n);
        for ([p, f] of t.GamepadVersionMap) this.M_f.set(p, f);
        for (const d of t.BlockInput) this.lmS.add(d);
        this.dEe()
    }
    Clear()
    {
        this.hEe.clear();
        this.lEe.clear();
        this.uEe.clear();
        this.sEe = void 0;
        this.aEe = 0;
        this.Lo = void 0;
        this.S_f.clear();
        this.M_f.clear();
        this.P_f.clear();
        this.A_f.clear();
        this.D_f.clear();
        this.k_f.clear();
        this.lmS.clear()
    }
    GetBlockInputKeySet()
    {
        return this.lmS
    }
    dEe()
    {
        this.hEe.clear();
        this.lEe.clear();
        for (var [t, i] of this.uEe)
        {
            var e = InputSettings_1.InputSettings.GetKey(i);
            e && ((e.IsKeyboardKey || e.IsMouseButton) && this.hEe.set(t, i), e.IsGamepadKey) && this.lEe.set(t, i)
        }
    }
    SwitchKeysByBindingType(t)
    {
        var i = this.A_f.get(t) ?? this.A_f.get(0);
        e = this.D_f.get(t) ?? this.D_f.get(0);
        s = this.k_f.get(t) ?? this.k_f.get(0);
        h = new Map;
        if (i)
            for (var [r, a] of i) h.set(r, a);
        if (e)
            for (var [o, n] of e) h.set(o, n);
        if (s && this.k_f.set(t, s), h)
        {
            this.CurrentBindingType = t;
            this.uEe.clear();
            this.hEe.clear();
            this.lEe.clear();
            for (var [p, f] of h) this.AddKey(p, f, t)
        }
    }
    AddKey(t, i, e)
    {
        this.U_f(e).set(t, i);
        this.CurrentBindingType === e && this.uEe.set(t, i);
        var s = InputSettings_1.InputSettings.GetKey(i);
        s && ((s.IsKeyboardKey || s.IsMouseButton) && (this.x_f(e).set(t, i); this.CurrentBindingType === e) && this.hEe.set(t, i), s.IsGamepadKey) && (this.B_f(e).set(t, i); this.CurrentBindingType === e) && this.lEe.set(t, i)
    }
    RemoveKey(t, i)
    {
        this.U_f(i).delete(t);
        this.x_f(i).delete(t);
        this.B_f(i).delete(t);
        this.CurrentBindingType === i && (this.uEe.delete(t); this.hEe.delete(t); this.lEe.delete(t))
    }
    ReplaceKeyboardKeyMap(t, i)
    {
        var e, s;
        h = this.x_f(t);
        h.clear();
        for ([e, s] of i) h.set(e, s);
        this.F$M(t)
    }
    ReplaceGamepadKeyMap(t, i)
    {
        var e, s;
        h = this.B_f(t);
        h.clear();
        for ([e, s] of i) h.set(e, s);
        this.F$M(t)
    }
    F$M(t)
    {
        var i, e, s, h;
        r = this.x_f(t);
        a = this.B_f(t);
        o = this.U_f(t);
        o.clear();
        for ([i, e] of r) o.set(i, e);
        for ([s, h] of a) o.set(s, h);
        this.CurrentBindingType === t && (this.uEe = o; this.dEe())
    }
    GetAxisName()
    {
        return this.sEe
    }
    SetKeyboardVersion(t, i)
    {
        this.S_f.set(i, t)
    }
    GetKeyboardVersion(t)
    {
        return this.S_f.get(t) ?? 0
    }
    SetGamepadVersion(t, i)
    {
        this.M_f.set(i, t)
    }
    GetGamepadVersion(t)
    {
        return this.M_f.get(t) ?? 0
    }
    GetCombinationAxisKeyMap()
    {
        return InputSettings_1.InputSettings.GetCombinationAxisKeyMap(this.sEe)
    }
    HasKeyboardCombinationAxis(t)
    {
        return 0 < this.x_f(t).size
    }
    HasGamepadCombinationAxis(t)
    {
        return 0 < this.B_f(t).size
    }
    GetAxisMappingType()
    {
        return this.aEe
    }
    GetSourceAxisValue(t)
    {
        let i = this.k_f.get(this.CurrentBindingType);
        return (i = i || this.k_f.get(0)).get(t)
    }
    GetSourceAxisValueByBindingType(t, i)
    {
        i = this.k_f.get(i);
        if (i)
        {
            i = i.get(t);
            if (void 0 !== i) return i
        }
        i = this.k_f.get(0);
        if (i) return i.get(t)
    }
    GetConfigId()
    {
        return this.Mne
    }
    GetAllPcKeyNameMap(t)
    {
        for (var [i, e] of this.A_f) t.set(i, e)
    }
    GetPcKeyNameMap(t, i)
    {
        var e, s;
        for ([e, s] of this.x_f(i)) t.set(e, s)
    }
    GetAllGamepadKeyNameMap(t)
    {
        for (var [i, e] of this.D_f) t.set(i, e)
    }
    GetGamepadKeyNameMap(t, i)
    {
        var e, s;
        for ([e, s] of this.B_f(i)) t.set(e, s)
    }
    GetKeyMap(t, i)
    {
        var e, s;
        for ([e, s] of this.U_f(i)) t.set(e, s)
    }
    GetCopyKeyMapToBindingTypeMap()
    {
        var t, i;
        e = new Map;
        for ([t, i] of this.P_f)
        {
            var s, h;
            r = new Map;
            for ([s, h] of i) r.set(s, h);
            e.set(t, r)
        }
        return e
    }
    GetCurrentPlatformKeyNameMap(t)
    {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameMap(t; this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameMap(t; this.CurrentBindingType)
    }
    HasKey(t, i, e)
    {
        return this.U_f(e).get(t) === i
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
    q_f(t)
    {
        let i = this.k_f.get(t);
        return i || (i = new Map; this.k_f.set(t, i)), i
    }
}
exports.InputCombinationAxisBinding = InputCombinationAxisBinding;
//# sourceMappingURL=InputCombinationAxisBinding.js.map
