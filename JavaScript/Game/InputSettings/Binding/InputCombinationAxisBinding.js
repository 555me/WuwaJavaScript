"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputCombinationAxisBinding = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    InputSettings_1 = require("../InputSettings");
class InputCombinationAxisBinding {
    constructor() {
        this.Mne = 0, this.hEe = new Map, this.lEe = new Map, this.uEe = new Map, this.sEe = void 0, this.Lo = void 0, this.aEe = 0, this.SecondaryKeyScaleMap = void 0, this.Vhf = new Map, this.Hhf = new Map, this.zhf = new Map, this.Jhf = new Map, this.Zhf = new Map, this.rlf = new Map, this.CurrentBindingType = 0
    }
    Initialize(t) {
        this.Mne = t.Id, this.sEe = t.AxisName, this.Lo = t, this.aEe = this.Lo.AxisType, this.CurrentBindingType = this.Lo.ExclusiveType;
        var i, s, e, h, r, a, n, o, p, f, M = this.elf(this.Lo.ExclusiveType),
            u = this.tlf(this.Lo.ExclusiveType),
            v = this.ilf(this.Lo.ExclusiveType),
            y = this.olf(this.Lo.ExclusiveType);
        for ([i, s] of t.PcKeyMap) u.set(i, s), M.set(i, s);
        for ([e, h] of t.GamepadKeyMap) v.set(e, h), M.set(e, h);
        for ([r, a] of t.SecondaryKeyScaleMap) y.set(r, a);
        this.uEe = M, this.SecondaryKeyScaleMap = y;
        for ([n, o] of t.KeyboardVersionMap) this.Vhf.set(n, o);
        for ([p, f] of t.GamepadVersionMap) this.Hhf.set(p, f);
        this.dEe()
    }
    Clear() {
        this.hEe.clear(), this.lEe.clear(), this.uEe.clear(), this.sEe = void 0, this.aEe = 0, this.Lo = void 0, this.Vhf.clear(), this.Hhf.clear(), this.zhf.clear(), this.Jhf.clear(), this.Zhf.clear(), this.rlf.clear()
    }
    dEe() {
        this.hEe.clear(), this.lEe.clear();
        for (var [t, i] of this.uEe) {
            var s = InputSettings_1.InputSettings.GetKey(i);
            s && ((s.IsKeyboardKey || s.IsMouseButton) && this.hEe.set(t, i), s.IsGamepadKey) && this.lEe.set(t, i)
        }
    }
    SwitchKeysByBindingType(t) {
        var i = this.Jhf.get(t) ?? this.Jhf.get(0),
            s = this.Zhf.get(t) ?? this.Zhf.get(0),
            e = this.rlf.get(t) ?? this.rlf.get(0),
            h = new Map;
        if (i)
            for (var [r, a] of i) h.set(r, a);
        if (s)
            for (var [n, o] of s) h.set(n, o);
        if (e && this.rlf.set(t, e), h) {
            this.CurrentBindingType = t, this.uEe.clear(), this.hEe.clear(), this.lEe.clear();
            for (var [p, f] of h) this.AddKey(p, f, t)
        }
    }
    AddKey(t, i, s) {
        this.elf(s).set(t, i), this.CurrentBindingType === s && this.uEe.set(t, i);
        var e = InputSettings_1.InputSettings.GetKey(i);
        e && ((e.IsKeyboardKey || e.IsMouseButton) && (this.tlf(s).set(t, i), this.CurrentBindingType === s) && this.hEe.set(t, i), e.IsGamepadKey) && (this.ilf(s).set(t, i), this.CurrentBindingType === s) && this.lEe.set(t, i)
    }
    RemoveKey(t, i) {
        this.elf(i).delete(t), this.tlf(i).delete(t), this.ilf(i).delete(t), this.CurrentBindingType === i && (this.uEe.delete(t), this.hEe.delete(t), this.lEe.delete(t))
    }
    GetAxisName() {
        return this.sEe
    }
    SetKeyboardVersion(t, i) {
        this.Vhf.set(i, t)
    }
    GetKeyboardVersion(t) {
        return this.Vhf.get(t) ?? 0
    }
    SetGamepadVersion(t, i) {
        this.Hhf.set(i, t)
    }
    GetGamepadVersion(t) {
        return this.Hhf.get(t) ?? 0
    }
    GetCombinationAxisKeyMap() {
        return InputSettings_1.InputSettings.GetCombinationAxisKeyMap(this.sEe)
    }
    HasKeyboardCombinationAxis(t) {
        return 0 < this.tlf(t).size
    }
    HasGamepadCombinationAxis(t) {
        return 0 < this.ilf(t).size
    }
    GetAxisMappingType() {
        return this.aEe
    }
    GetSourceAxisValue(t) {
        let i = this.rlf.get(this.CurrentBindingType);
        return (i = i || this.rlf.get(0)).get(t)
    }
    GetConfigId() {
        return this.Mne
    }
    GetAllPcKeyNameMap(t) {
        for (var [i, s] of this.Jhf) t.set(i, s)
    }
    GetPcKeyNameMap(t, i) {
        var s, e;
        for ([s, e] of this.tlf(i)) t.set(s, e)
    }
    GetAllGamepadKeyNameMap(t) {
        for (var [i, s] of this.Zhf) t.set(i, s)
    }
    GetGamepadKeyNameMap(t, i) {
        var s, e;
        for ([s, e] of this.ilf(i)) t.set(s, e)
    }
    GetKeyMap(t, i) {
        var s, e;
        for ([s, e] of this.elf(i)) t.set(s, e)
    }
    GetCopyKeyMapToBindingTypeMap() {
        var t, i, s = new Map;
        for ([t, i] of this.zhf) {
            var e, h, r = new Map;
            for ([e, h] of i) r.set(e, h);
            s.set(t, r)
        }
        return s
    }
    GetCurrentPlatformKeyNameMap(t) {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameMap(t, this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameMap(t, this.CurrentBindingType)
    }
    HasKey(t, i, s) {
        return this.elf(s).get(t) === i
    }
    elf(t) {
        let i = this.zhf.get(t);
        return i || (i = new Map, this.zhf.set(t, i)), i
    }
    tlf(t) {
        let i = this.Jhf.get(t);
        return i || (i = new Map, this.Jhf.set(t, i)), i
    }
    ilf(t) {
        let i = this.Zhf.get(t);
        return i || (i = new Map, this.Zhf.set(t, i)), i
    }
    olf(t) {
        let i = this.rlf.get(t);
        return i || (i = new Map, this.rlf.set(t, i)), i
    }
}
exports.InputCombinationAxisBinding = InputCombinationAxisBinding;
//# sourceMappingURL=InputCombinationAxisBinding.js.map