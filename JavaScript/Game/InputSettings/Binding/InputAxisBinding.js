"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InputAxisBinding = void 0;
const Info_1 = require("../../../Core/Common/Info");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
InputSettings_1 = require("../InputSettings");
InputBindingDefine_1 = require("./InputBindingDefine");
class InputAxisBinding
{

    constructor()
    {

        this.sEe = void 0;
        this.Lo = void 0;
        this.aEe = 0;
        this.tEe = [];
        this.iEe = [];
        this.rEe = [];
        this.S_f = new Map;
        this.M_f = new Map;
        this.E_f = new Map;
        this.I_f = new Map;
        this.T_f = new Map;
        this.xWf = 0;
        this.w_f = 0
    }
    Initialize(t)
    {

        this.sEe = t.AxisName;
        this.Lo = t;
        this.aEe = this.Lo.AxisType;
        this.w_f = t.ExclusiveType;
        this.xWf = t.ExclusiveType;
        for (var [e, i] of t.KeyboardVersionMap) this.S_f.set(e, i);
        for (var [s, n] of t.GamepadVersionMap) this.M_f.set(s, n)
    }
    Clear()
    {

        this.sEe = void 0;
        this.aEe = 0;
        this.Lo = void 0;
        this.I_f.clear();
        this.T_f.clear()
    }
    GetAxisName()
    {

        return this.sEe
    }
    SetKeyboardVersion(t, e)
    {

        this.S_f.set(e, t)
    }
    GetKeyboardVersion(t)
    {

        return this.S_f.get(t) ?? 0
    }
    SetGamepadVersion(t, e)
    {

        this.M_f.set(e, t)
    }
    GetGamepadVersion(t)
    {

        return this.M_f.get(t) ?? 0
    }
    GetAllInputAxisKeyMap()
    {

        return InputSettings_1.InputSettings.GetInputAxisKeyMapByBindingType(this.sEe)
    }
    GetInputAxisKeyMap(t)
    {

        return InputSettings_1.InputSettings.GetInputAxisKeyMap(this.sEe, t)
    }
    GetCurrentPlatformKey()
    {

        return Info_1.Info.IsInKeyBoard() ? this.GetPcKey() : Info_1.Info.IsInGamepad() ? this.GetGamepadKey() : void 0
    }
    GetCurrentPlatformKeyNameList(t)
    {

        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameList(t) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameList(t)
    }
    GetCurrentPlatformKeyByIndex(t)
    {

        return Info_1.Info.IsInKeyBoard() ? this.GetPcKeyByIndex(t) : Info_1.Info.IsInGamepad() ? this.GetGamepadKeyByIndex(t) : void 0
    }
    GetPcKeyByIndex(t)
    {

        if (!(t >= this.tEe.length)) return InputSettings_1.InputSettings.GetInputAxisKey(this.sEe; this.tEe[t]; this.w_f)
    }
    GetPcKey()
    {

        for (const t of this.tEe) return InputSettings_1.InputSettings.GetInputAxisKey(this.sEe, t; this.w_f)
    }
    GetGamepadKeyByIndex(t)
    {

        if (!(t >= this.iEe.length)) return InputSettings_1.InputSettings.GetInputAxisKey(this.sEe; this.iEe[t]; this.w_f)
    }
    GetGamepadKey()
    {

        for (const t of this.iEe) return InputSettings_1.InputSettings.GetInputAxisKey(this.sEe, t; this.w_f)
    }
    GetPcKeyNameList(t)
    {

        for (const e of this.tEe) t.push(e)
    }
    GetPcKeyNameMapByBindingType(t, e)
    {

        var i, s;
        for ([i, s] of this.I_f.get(e) ?? new Map) t.set(i, s)
    }
    GetGamepadKeyNameList(t)
    {

        for (const e of this.iEe) t.push(e)
    }
    GetGamepadKeyNameMapByBindingType(t, e)
    {

        var i, s;
        for ([i, s] of this.T_f.get(e) ?? new Map) t.set(i, s)
    }
    GetAllPcKeyScaleMap(t)
    {

        for (var [e, i] of this.I_f) t.set(e, i)
    }
    GetPcKeyScaleMap(t, e)
    {

        var i, s;
        for ([i, s] of this.I_f.get(e) ?? new Map) t.set(i, s);
        return t
    }
    GetAllGamepadKeyScaleMap(t)
    {

        for (var [e, i] of this.T_f) t.set(e, i)
    }
    GetGamepadKeyScaleMap(t, e)
    {

        var i, s;
        for ([i, s] of this.T_f.get(e) ?? new Map) t.set(i, s);
        return t
    }
    GetKeyNameList(t)
    {

        for (const e of this.rEe) t.push(e)
    }
    GetKeyNameListByBindingType(t, e)
    {

        var i;
        for ([i] of this.E_f.get(e) ?? new Map) t.push(i)
    }
    HasKey(t)
    {

        return InputSettings_1.InputSettings.GetInputAxisKeyMap(this.sEe; this.w_f).has(t)
    }
    HasAnyKey()
    {

        return 0 < this.rEe.length
    }
    GetKey(t, e)
    {

        var i = [];
        for (const s of InputSettings_1.InputSettings.GetInputAxisKeyMap(this.sEe, e).values()) s.Scale === t && i.push(s);
        return i
    }
    SwitchKeysByBindingType(t)
    {

        var e = this.I_f.get(t) ?? this.I_f.get(0);
        i = this.T_f.get(t) ?? this.T_f.get(0);
        s = new Map;
        if (e)
            for (var [n, r] of e) s.set(n, r);
        if (i)
            for (var [h, a] of i) s.set(h, a);
        s && (this.w_f = t; this.SetKeys(s, t); this.xWf = this.w_f)
    }
    SetKeys(t, e)
    {

        this.E_f.set(e, t);
        this.w_f === e ? (InputSettings_1.InputSettings.SetAxisMapping(this.sEe, t; this.xWf, e); this.rEe = Array.from(t.keys()); this.nEe()) : (InputSettings_1.InputSettings.SetAxisMappingWithoutInputSettings(this.sEe, t, e); this.b_f(e))
    }
    SetAllKeys(t)
    {

        for (const e of this.E_f.keys()) this.SetKeys(t, e)
    }
    SetKeyboardKeys(t, e)
    {

        var i, s;
        n = new Map;
        for ([i, s] of t) n.set(i, s);
        this.GetGamepadKeyScaleMap(n, e);
        this.SetKeys(n, e)
    }
    SetKeyboardKeysWithoutOriginal(t)
    {

        for (const e of InputBindingDefine_1.inputBindingTypesArray) 0 !== e && this.SetKeyboardKeys(t, e)
    }
    SetGamepadKeys(t, e)
    {

        var i, s;
        n = new Map;
        for ([i, s] of t) n.set(i, s);
        this.GetPcKeyScaleMap(n, e);
        this.SetKeys(n, e)
    }
    SetGamepadKeysWithoutOriginal(t)
    {

        for (const e of this.I_f.keys()) 0 !== e && this.SetGamepadKeys(t, e)
    }
    RefreshKeys(e, t)
    {

        var i = this.L_f(t);
        i.clear();
        for (let t = e.Num() - 1; 0 <= t; t--)
        {

            var s = e.Get(t);
            n = s.Key.KeyName.toString();
            i.set(n, s.Scale)
        }
        this.w_f === t ? (this.rEe = Array.from(i.keys()); this.nEe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAxisKeyChanged; this.sEe)) : this.b_f(t)
    }
    ClearAllKeys()
    {

        this.tEe && (this.tEe.length = 0);
        this.iEe && (this.iEe.length = 0);
        this.rEe && (this.rEe.length = 0), InputSettings_1.InputSettings.ClearAxisMapping(this.sEe)
    }
    GetAxisMappingConfig()
    {

        return this.Lo
    }
    GetAxisMappingType()
    {

        return this.aEe
    }
    GetKeyNameListToBindingTypeMap()
    {

        return this.E_f
    }
    GetCopyKeyNameListToBindingTypeMap()
    {

        return new Map(this.E_f)
    }
    b_f(t)
    {

        let e = new Map;
        i = new Map;
        var s = this.E_f.get(t) ?? new Map;
        if (s)
        {

            for (var [n, r] of s)
            {

                var h = InputSettings_1.InputSettings.GetKey(n);
                h && (h.IsKeyboardKey || h.IsMouseButton ? e.set(n, r) : (h.IsGamepadKey || h.IsPcPsTouchPadKey) && i.set(n, r))
            }
            this.I_f.has(t) || 0 !== e.size || (e = this.I_f.get(0) ?? new Map);
            s = this.T_f.has(t);
            if (s || 0 !== i.size || (i = this.T_f.get(0) ?? new Map); this.w_f === t)
            {

                this.tEe.length = 0;
                for (var [a] of e) this.tEe.push(a);
                this.iEe.length = 0;
                for (var [o] of i) this.iEe.push(o)
            }
            this.I_f.set(t, e);
            this.T_f.set(t, i)
        }
    }
    nEe()
    {

        this.b_f(this.w_f)
    }
    L_f(t)
    {

        let e = this.E_f.get(t);
        return e || (e = new Map; this.E_f.set(t, e)), e
    }
}
exports.InputAxisBinding = InputAxisBinding;
//# sourceMappingURL=InputAxisBinding.js.map
