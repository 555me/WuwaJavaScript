"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputCombinationActionBinding = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    InputSettings_1 = require("../InputSettings"),
    InputBindingDefine_1 = require("./InputBindingDefine");
class InputCombinationActionBinding {
    constructor() {
        this.hEe = new Map, this.lEe = new Map, this.uEe = new Map, this.cEe = -0, this.ZMe = void 0, this.Vhf = new Map, this.Hhf = new Map, this.zhf = new Map, this.Jhf = new Map, this.Zhf = new Map, this.ConfigBindingType = 0, this.CurrentBindingType = 0
    }
    mig(t) {
        var i = new Map,
            e = new Map,
            s = new Map,
            a = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(t);
        if (this.ConfigBindingType = a.ExclusiveType, this.CurrentBindingType = a.ExclusiveType, 0 === this.ConfigBindingType)
            for (const u of InputBindingDefine_1.inputBindingTypesArray) {
                i.clear(), e.clear(), s.clear();
                for (var [r, n] of a.PcKeys) i.set(r, n), s.set(r, n);
                this.Jhf.set(u, i);
                for (var [h, o] of a.GamepadKeys) e.set(h, o), s.set(h, o);
                this.Zhf.set(u, e), this.zhf.set(u, s)
            } else {
                for (var [p, f] of a.PcKeys) i.set(p, f), s.set(p, f);
                this.Jhf.set(this.ConfigBindingType, i);
                for (var [y, M] of a.GamepadKeys) e.set(y, M), s.set(y, M);
                this.Zhf.set(this.ConfigBindingType, e), this.zhf.set(this.ConfigBindingType, s)
            }
    }
    fig(t) {
        t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(t);
        this.ConfigBindingType = t?.ExclusiveType ?? 0, this.CurrentBindingType = t?.ExclusiveType ?? 0, this.Jhf.set(this.ConfigBindingType, new Map), this.Zhf.set(this.ConfigBindingType, new Map), this.zhf.set(this.ConfigBindingType, new Map)
    }
    Initialize(t, i, e) {
        this.ZMe = t, this.cEe = i, e ? this.mig(t) : this.fig(t)
    }
    InitializeBindingType(t) {
        this.CurrentBindingType = t
    }
    Clear() {
        this.hEe.clear(), this.lEe.clear(), this.uEe.clear(), this.ZMe = void 0, this.zhf.clear(), this.Jhf.clear(), this.Zhf.clear()
    }
    SwitchKeysByBindingType(t) {
        var i = this.Jhf.get(t) ?? this.Jhf.get(0),
            e = this.Zhf.get(t) ?? this.Zhf.get(0),
            s = new Map;
        if (i)
            for (var [a, r] of i) s.set(a, r);
        if (e)
            for (var [n, h] of e) s.set(n, h);
        if (s) {
            this.CurrentBindingType = t, this.uEe.clear(), this.hEe.clear(), this.lEe.clear();
            for (var [o, p] of s) this.AddKey(o, p, t)
        }
    }
    AddKey(t, i, e) {
        this.elf(e).set(t, i), this.CurrentBindingType === e && this.uEe.set(t, i);
        var s = InputSettings_1.InputSettings.GetKey(t);
        s && ((s.IsKeyboardKey || s.IsMouseButton) && (this.tlf(e).set(t, i), this.CurrentBindingType === e) && this.hEe.set(t, i), s.IsGamepadKey) && (this.ilf(e).set(t, i), this.CurrentBindingType === e) && this.lEe.set(t, i)
    }
    AddKeyEmptyData(t) {
        this.elf(t).clear(), this.CurrentBindingType === t && this.uEe.clear(), this.tlf(t).clear(), this.CurrentBindingType === t && this.hEe.clear(), this.ilf(t).clear(), this.CurrentBindingType === t && this.lEe.clear()
    }
    RemoveKey(t, i) {
        return this.zhf.get(i)?.delete(t), this.Jhf.get(i)?.delete(t), this.Zhf.get(i)?.delete(t), this.CurrentBindingType === i && (this.uEe.delete(t), this.hEe.delete(t), this.lEe.delete(t), !0)
    }
    GetKeyMapByBindingType(t, i) {
        i = this.gWf(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    HasAnyKey() {
        for (const e of this.zhf.values())
            for (var [t, i] of e)
                if (t && i) return !0;
        return !1
    }
    GetKeyMap(t) {
        var i = this.gWf(this.CurrentBindingType);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    IsValid() {
        return !!this.uEe && 0 < this.uEe.size
    }
    GetActionName() {
        return this.ZMe
    }
    SetKeyboardVersion(t, i) {
        this.Vhf.set(i, t)
    }
    SetKeyboardVersionMap(t) {
        for (var [i, e] of t) this.Vhf.set(i, e)
    }
    GetKeyboardVersion(t) {
        return this.Vhf.get(t) ?? 0
    }
    SetGamepadVersion(t, i) {
        this.Hhf.set(i, t)
    }
    SetGamepadVersionMap(t) {
        for (var [i, e] of t) this.Hhf.set(i, e)
    }
    GetGamepadVersion(t) {
        return this.Hhf.get(t) ?? 0
    }
    HasKeyboardCombinationAction(t) {
        t = this.CWf(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationActionByBindingType(t) {
        t = this.pWf(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationAction() {
        var t = this.pWf(this.CurrentBindingType);
        return !!t && 0 < t.size
    }
    HasCombinationAction(t, i) {
        return this.HasKey(t, i, this.CurrentBindingType)
    }
    GetSecondaryKeyValidTime() {
        return this.cEe
    }
    GetAllPcKeyNameMap(t) {
        for (var [i, e] of this.Jhf) {
            var s, a, r = new Map;
            for ([s, a] of e) r.set(s, a);
            t.set(i, r)
        }
    }
    GetPcKeyNameMap(t, i) {
        i = this.CWf(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetPcKeyNameList(t, i) {
        i = this.CWf(i);
        if (i)
            for (var [e, s] of i) t.push(e), t.push(s)
    }
    GetAllGamepadKeyNameMap(t) {
        for (var [i, e] of this.Zhf) {
            var s, a, r = new Map;
            for ([s, a] of e) r.set(s, a);
            t.set(i, r)
        }
    }
    GetGamepadKeyNameMapByBindingType(t, i) {
        i = this.pWf(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameMap(t) {
        var i = this.pWf(this.CurrentBindingType);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameList(t, i) {
        i = this.pWf(i);
        if (i)
            for (var [e, s] of i) t.push(e), t.push(s)
    }
    GetCurrentPlatformKeyNameMap(t) {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameMap(t, this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameMapByBindingType(t, this.CurrentBindingType)
    }
    GetCurrentPlatformKeyNameList(t) {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameList(t, this.CurrentBindingType) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameList(t, this.CurrentBindingType)
    }
    HasKey(t, i, e) {
        e = this.gWf(e);
        return !!e && e.get(t) === i
    }
    HasKeyByAll(t, i) {
        for (const e of this.zhf.values())
            if (e.get(t) === i) return !0;
        return !1
    }
    GetSecondaryKeyNameByMainKey(t, i) {
        i = this.gWf(i);
        if (i) return i.get(t)
    }
    GetKeyMapToBindingTypeMap() {
        return this.zhf
    }
    GetCopyKeyMap() {
        var t, i, e = new Map;
        for ([t, i] of this.zhf.get(this.CurrentBindingType)) e.set(t, i);
        return e
    }
    GetCopyKeyMapToBindingTypeMap() {
        var t, i, e = new Map;
        for ([t, i] of this.zhf) {
            var s, a, r = new Map;
            for ([s, a] of i) r.set(s, a);
            e.set(t, r)
        }
        return e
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
    gWf(t) {
        let i = this.zhf.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.zhf.get(this.ConfigBindingType)
    }
    CWf(t) {
        let i = this.Jhf.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.Jhf.get(this.ConfigBindingType)
    }
    pWf(t) {
        let i = this.Zhf.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.Zhf.get(this.ConfigBindingType)
    }
}
exports.InputCombinationActionBinding = InputCombinationActionBinding;
//# sourceMappingURL=InputCombinationActionBinding.js.map