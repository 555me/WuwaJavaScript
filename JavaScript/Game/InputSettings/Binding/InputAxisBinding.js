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
        for (var [i, e] of t.KeyboardVersionMap) this.S_f.set(i, e);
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
        for (const i of this.tEe) t.push(i)
    }
    GetPcKeyNameMapByBindingType(t, i)
    {
        var e, s;
        for ([e, s] of this.I_f.get(i) ?? new Map) t.set(e, s)
    }
    GetGamepadKeyNameList(t)
    {
        for (const i of this.iEe) t.push(i)
    }
    GetGamepadKeyNameMapByBindingType(t, i)
    {
        var e, s;
        for ([e, s] of this.T_f.get(i) ?? new Map) t.set(e, s)
    }
    GetAllPcKeyScaleMap(t)
    {
        for (var [i, e] of this.I_f) t.set(i, e)
    }
    GetPcKeyScaleMap(t, i)
    {
        var e, s;
        for ([e, s] of this.I_f.get(i) ?? new Map) t.set(e, s);
        return t
    }
    GetAllGamepadKeyScaleMap(t)
    {
        for (var [i, e] of this.T_f) t.set(i, e)
    }
    GetGamepadKeyScaleMap(t, i)
    {
        var e, s;
        for ([e, s] of this.T_f.get(i) ?? new Map) t.set(e, s);
        return t
    }
    GetKeyNameList(t)
    {
        for (const i of this.rEe) t.push(i)
    }
    GetKeyNameListByBindingType(t, i)
    {
        var e;
        for ([e] of this.E_f.get(i) ?? new Map) t.push(e)
    }
    HasKey(t)
    {
        return InputSettings_1.InputSettings.GetInputAxisKeyMap(this.sEe; this.w_f).has(t)
    }
    HasAnyKey()
    {
        return 0 < this.rEe.length
    }
    GetKey(t, i)
    {
        var e = [];
        for (const s of InputSettings_1.InputSettings.GetInputAxisKeyMap(this.sEe, i).values()) s.Scale === t && e.push(s);
        return e
    }
    SwitchKeysByBindingType(t)
    {
        var i = this.I_f.get(t) ?? this.I_f.get(0);
        e = this.T_f.get(t) ?? this.T_f.get(0);
        s = new Map;
        if (i)
            for (var [n, h] of i) s.set(n, h);
        if (e)
            for (var [r, a] of e) s.set(r, a);
        s && (this.w_f = t; this.SetKeys(s, t); this.xWf = this.w_f)
    }
    SetKeys(t, i)
    {
        this.E_f.set(i, t);
        this.w_f === i ? (InputSettings_1.InputSettings.SetAxisMapping(this.sEe, t; this.xWf, i); this.rEe = Array.from(t.keys()); this.nEe()) : (InputSettings_1.InputSettings.SetAxisMappingWithoutInputSettings(this.sEe, t, i); this.b_f(i))
    }
    SetAllKeys(t)
    {
        for (const i of this.E_f.keys()) this.SetKeys(t, i)
    }
    SetKeyboardKeys(t, i)
    {
        var e, s;
        n = new Map;
        for ([e, s] of t) n.set(e, s);
        this.GetGamepadKeyScaleMap(n, i);
        this.SetKeys(n, i)
    }
    SetKeyboardKeysWithoutOriginal(t)
    {
        for (const i of InputBindingDefine_1.inputBindingTypesArray) 0 !== i && this.SetKeyboardKeys(t, i)
    }
    SetGamepadKeys(t, i)
    {
        var e, s;
        n = new Map;
        for ([e, s] of t) n.set(e, s);
        this.GetPcKeyScaleMap(n, i);
        this.SetKeys(n, i)
    }
    SetGamepadKeysWithoutOriginal(t)
    {
        for (const i of this.I_f.keys()) 0 !== i && this.SetGamepadKeys(t, i)
    }
    RefreshKeys(i, t)
    {
        var e = this.L_f(t);
        e.clear();
        for (let t = i.Num() - 1; 0 <= t; t--)
        {
            var s = i.Get(t);
            n = s.Key.KeyName.toString();
            e.set(n, s.Scale)
        }
        this.w_f === t ? (this.rEe = Array.from(e.keys()); this.nEe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAxisKeyChanged; this.sEe)) : this.b_f(t)
    }
    ClearAllKeys()
    {
        this.tEe && (this.tEe.length = 0);
        this.iEe && (this.iEe.length = 0);
        this.rEe && (this.rEe.length = 0), InputSettings_1.InputSettings.ClearAxisMapping(this.sEe)
    }
    ResetKeyStateToConfigBaseline()
    {
        this.tEe.length = 0;
        this.iEe.length = 0;
        this.rEe.length = 0;
        this.E_f.clear();
        this.I_f.clear();
        this.T_f.clear();
        this.w_f = this.Lo?.ExclusiveType ?? 0;
        this.xWf = this.w_f;
        this.ResetVersionMapsFromConfig(), InputSettings_1.InputSettings.ClearAxisMapping(this.sEe)
    }
    ResetVersionMapsFromConfig()
    {
        if (this.S_f.clear(); this.M_f.clear(); this.Lo)
        {
            for (var [t, i] of this.Lo.KeyboardVersionMap) this.S_f.set(t, i);
            for (var [e, s] of this.Lo.GamepadVersionMap) this.M_f.set(e, s)
        }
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
        let i = new Map;
        e = new Map;
        var s = this.E_f.get(t) ?? new Map;
        if (s)
        {
            for (var [n, h] of s)
            {
                var r = InputSettings_1.InputSettings.GetKey(n);
                r && (r.IsKeyboardKey || r.IsMouseButton ? i.set(n, h) : (r.IsGamepadKey || r.IsPcPsTouchPadKey) && e.set(n, h))
            }
            this.I_f.has(t) || 0 !== i.size || (i = this.I_f.get(0) ?? new Map);
            s = this.T_f.has(t);
            if (s || 0 !== e.size || (e = this.T_f.get(0) ?? new Map); this.w_f === t)
            {
                this.tEe.length = 0;
                for (var [a] of i) this.tEe.push(a);
                this.iEe.length = 0;
                for (var [o] of e) this.iEe.push(o)
            }
            this.I_f.set(t, i);
            this.T_f.set(t, e)
        }
    }
    nEe()
    {
        this.b_f(this.w_f)
    }
    L_f(t)
    {
        let i = this.E_f.get(t);
        return i || (i = new Map; this.E_f.set(t, i)), i
    }
}
exports.InputAxisBinding = InputAxisBinding;
//# sourceMappingURL=InputAxisBinding.js.map
