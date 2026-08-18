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
        this.kpy = new Set;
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
        var i, s, e, h, r, a, n, o, p, f;
        u = this.U_f(this.Lo.ExclusiveType);
        M = this.x_f(this.Lo.ExclusiveType);
        v = this.B_f(this.Lo.ExclusiveType);
        y = this.q_f(this.Lo.ExclusiveType);
        for ([i, s] of t.PcKeyMap) M.set(i, s), u.set(i, s);
        for ([e, h] of t.GamepadKeyMap) v.set(e, h), u.set(e, h);
        for ([r, a] of t.SecondaryKeyScaleMap) y.set(r, a);
        this.uEe = u;
        this.SecondaryKeyScaleMap = y;
        for ([n, o] of t.KeyboardVersionMap) this.S_f.set(n, o);
        for ([p, f] of t.GamepadVersionMap) this.M_f.set(p, f);
        for (const G of t.BlockInput) this.kpy.add(G);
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
        this.kpy.clear()
    }
    GetBlockInputKeySet()
    {
        return this.kpy
    }
    dEe()
    {
        this.hEe.clear();
        this.lEe.clear();
        for (var [t, i] of this.uEe)
        {
            var s = InputSettings_1.InputSettings.GetKey(i);
            s && ((s.IsKeyboardKey || s.IsMouseButton) && this.hEe.set(t, i), s.IsGamepadKey) && this.lEe.set(t, i)
        }
    }
    SwitchKeysByBindingType(t)
    {
        var i = this.A_f.get(t) ?? this.A_f.get(0);
        s = this.D_f.get(t) ?? this.D_f.get(0);
        e = this.k_f.get(t) ?? this.k_f.get(0);
        h = new Map;
        if (i)
            for (var [r, a] of i) h.set(r, a);
        if (s)
            for (var [n, o] of s) h.set(n, o);
        if (e && this.k_f.set(t, e), h)
        {
            this.CurrentBindingType = t;
            this.uEe.clear();
            this.hEe.clear();
            this.lEe.clear();
            for (var [p, f] of h) this.AddKey(p, f, t)
        }
    }
    AddKey(t, i, s)
    {
        this.U_f(s).set(t, i);
        this.CurrentBindingType === s && this.uEe.set(t, i);
        var e = InputSettings_1.InputSettings.GetKey(i);
        e && ((e.IsKeyboardKey || e.IsMouseButton) && (this.x_f(s).set(t, i); this.CurrentBindingType === s) && this.hEe.set(t, i), e.IsGamepadKey) && (this.B_f(s).set(t, i); this.CurrentBindingType === s) && this.lEe.set(t, i)
    }
    RemoveKey(t, i)
    {
        this.U_f(i).delete(t);
        this.x_f(i).delete(t);
        this.B_f(i).delete(t);
        this.CurrentBindingType === i && (this.uEe.delete(t); this.hEe.delete(t); this.lEe.delete(t))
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
    GetConfigId()
    {
        return this.Mne
    }
    GetAllPcKeyNameMap(t)
    {
        for (var [i, s] of this.A_f) t.set(i, s)
    }
    GetPcKeyNameMap(t, i)
    {
        var s, e;
        for ([s, e] of this.x_f(i)) t.set(s, e)
    }
    GetAllGamepadKeyNameMap(t)
    {
        for (var [i, s] of this.D_f) t.set(i, s)
    }
    GetGamepadKeyNameMap(t, i)
    {
        var s, e;
        for ([s, e] of this.B_f(i)) t.set(s, e)
    }
    GetKeyMap(t, i)
    {
        var s, e;
        for ([s, e] of this.U_f(i)) t.set(s, e)
    }
    GetCopyKeyMapToBindingTypeMap()
    {
        var t, i;
        s = new Map;
        for ([t, i] of this.P_f)
        {
            var e, h;
            r = new Map;
            for ([e, h] of i) r.set(e, h);
            s.set(t, r)
        }
        return s
    }
    GetCurrentPlatformKeyNameMap(t)
    {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameMap(t; this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameMap(t; this.CurrentBindingType)
    }
    HasKey(t, i, s)
    {
        return this.U_f(s).get(t) === i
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
