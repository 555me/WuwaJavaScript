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
        this.hEe = new Map, this.lEe = new Map, this.uEe = new Map, this.cEe = -0, this.ZMe = void 0, this.s_f = new Map, this.a_f = new Map, this.f_f = new Map, this.g_f = new Map, this.C_f = new Map, this.ConfigBindingType = 0, this.CurrentBindingType = 0
    }
    f2g(t) {
        var i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(t);
        if (this.ConfigBindingType = i.ExclusiveType, this.CurrentBindingType = i.ExclusiveType, 0 === this.ConfigBindingType)
            for (const m of InputBindingDefine_1.inputBindingTypesArray) {
                var e, s, a, n, r = new Map,
                    h = new Map,
                    o = new Map;
                for ([e, s] of i.PcKeys) r.set(e, s), o.set(e, s);
                this.g_f.set(m, r);
                for ([a, n] of i.GamepadKeys) h.set(a, n), o.set(a, n);
                this.C_f.set(m, h), this.f_f.set(m, o)
            } else {
                var p, f, y, M, u = new Map,
                    d = new Map,
                    v = new Map;
                for ([p, f] of i.PcKeys) u.set(p, f), v.set(p, f);
                this.g_f.set(this.ConfigBindingType, u);
                for ([y, M] of i.GamepadKeys) d.set(y, M), v.set(y, M);
                this.C_f.set(this.ConfigBindingType, d), this.f_f.set(this.ConfigBindingType, v)
            }
    }
    g2g(t) {
        t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(t);
        if (this.ConfigBindingType = t?.ExclusiveType ?? 0, this.CurrentBindingType = t?.ExclusiveType ?? 0, 0 === this.ConfigBindingType)
            for (const i of InputBindingDefine_1.inputBindingTypesArray) this.g_f.set(i, new Map), this.C_f.set(i, new Map), this.f_f.set(i, new Map);
        else this.g_f.set(this.ConfigBindingType, new Map), this.C_f.set(this.ConfigBindingType, new Map), this.f_f.set(this.ConfigBindingType, new Map)
    }
    Initialize(t, i, e) {
        this.ZMe = t, this.cEe = i, e ? this.f2g(t) : this.g2g(t)
    }
    InitializeBindingType(t) {
        this.CurrentBindingType = t
    }
    Clear() {
        this.hEe.clear(), this.lEe.clear(), this.uEe.clear(), this.ZMe = void 0, this.f_f.clear(), this.g_f.clear(), this.C_f.clear()
    }
    SwitchKeysByBindingType(t) {
        var i = this.g_f.get(t) ?? this.g_f.get(0),
            e = this.C_f.get(t) ?? this.C_f.get(0),
            s = new Map;
        if (i)
            for (var [a, n] of i) s.set(a, n);
        if (e)
            for (var [r, h] of e) s.set(r, h);
        if (s) {
            this.CurrentBindingType = t, this.uEe.clear(), this.hEe.clear(), this.lEe.clear();
            for (var [o, p] of s) this.AddKey(o, p, t)
        }
    }
    AddKey(t, i, e) {
        this.p_f(e).set(t, i), this.CurrentBindingType === e && this.uEe.set(t, i);
        var s = InputSettings_1.InputSettings.GetKey(t);
        s && ((s.IsKeyboardKey || s.IsMouseButton) && (this.v_f(e).set(t, i), this.CurrentBindingType === e) && this.hEe.set(t, i), s.IsGamepadKey) && (this.y_f(e).set(t, i), this.CurrentBindingType === e) && this.lEe.set(t, i)
    }
    AddKeyEmptyData(t) {
        this.p_f(t).clear(), this.CurrentBindingType === t && this.uEe.clear(), this.v_f(t).clear(), this.CurrentBindingType === t && this.hEe.clear(), this.y_f(t).clear(), this.CurrentBindingType === t && this.lEe.clear()
    }
    RemoveKey(t, i) {
        return this.f_f.get(i)?.delete(t), this.g_f.get(i)?.delete(t), this.C_f.get(i)?.delete(t), this.CurrentBindingType === i && (this.uEe.delete(t), this.hEe.delete(t), this.lEe.delete(t), !0)
    }
    GetKeyMapByBindingType(t, i) {
        i = this.hng(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    HasAnyKey() {
        for (const e of this.f_f.values())
            for (var [t, i] of e)
                if (t && i) return !0;
        return !1
    }
    GetKeyMap(t) {
        var i = this.hng(this.CurrentBindingType);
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
        this.s_f.set(i, t)
    }
    SetKeyboardVersionMap(t) {
        for (var [i, e] of t) this.s_f.set(i, e)
    }
    GetKeyboardVersion(t) {
        return this.s_f.get(t) ?? 0
    }
    SetGamepadVersion(t, i) {
        this.a_f.set(i, t)
    }
    SetGamepadVersionMap(t) {
        for (var [i, e] of t) this.a_f.set(i, e)
    }
    GetGamepadVersion(t) {
        return this.a_f.get(t) ?? 0
    }
    HasKeyboardCombinationAction(t) {
        t = this.lng(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationActionByBindingType(t) {
        t = this._ng(t);
        return !!t && 0 < t.size
    }
    HasGamepadCombinationAction() {
        var t = this._ng(this.CurrentBindingType);
        return !!t && 0 < t.size
    }
    HasCombinationAction(t, i) {
        return this.HasKey(t, i, this.CurrentBindingType)
    }
    GetSecondaryKeyValidTime() {
        return this.cEe
    }
    GetAllPcKeyNameMap(t) {
        for (var [i, e] of this.g_f) {
            var s, a, n = new Map;
            for ([s, a] of e) n.set(s, a);
            t.set(i, n)
        }
    }
    GetPcKeyNameMap(t, i) {
        i = this.lng(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetPcKeyNameList(t, i) {
        i = this.lng(i);
        if (i)
            for (var [e, s] of i) t.push(e), t.push(s)
    }
    GetAllGamepadKeyNameMap(t) {
        for (var [i, e] of this.C_f) {
            var s, a, n = new Map;
            for ([s, a] of e) n.set(s, a);
            t.set(i, n)
        }
    }
    GetGamepadKeyNameMapByBindingType(t, i) {
        i = this._ng(i);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameMap(t) {
        var i = this._ng(this.CurrentBindingType);
        if (i)
            for (var [e, s] of i) t.set(e, s)
    }
    GetGamepadKeyNameList(t, i) {
        i = this._ng(i);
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
        e = this.hng(e);
        return !!e && e.get(t) === i
    }
    HasKeyByAll(t, i) {
        for (const e of this.f_f.values())
            if (e.get(t) === i) return !0;
        return !1
    }
    GetSecondaryKeyNameByMainKey(t, i) {
        i = this.hng(i);
        if (i) return i.get(t)
    }
    GetKeyMapToBindingTypeMap() {
        return this.f_f
    }
    GetCopyKeyMap() {
        var t, i, e = new Map;
        for ([t, i] of this.f_f.get(this.CurrentBindingType)) e.set(t, i);
        return e
    }
    GetCopyKeyMapToBindingTypeMap() {
        var t, i, e = new Map;
        for ([t, i] of this.f_f) {
            var s, a, n = new Map;
            for ([s, a] of i) n.set(s, a);
            e.set(t, n)
        }
        return e
    }
    p_f(t) {
        let i = this.f_f.get(t);
        return i || (i = new Map, this.f_f.set(t, i)), i
    }
    v_f(t) {
        let i = this.g_f.get(t);
        return i || (i = new Map, this.g_f.set(t, i)), i
    }
    y_f(t) {
        let i = this.C_f.get(t);
        return i || (i = new Map, this.C_f.set(t, i)), i
    }
    hng(t) {
        let i = this.f_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.f_f.get(this.ConfigBindingType)
    }
    lng(t) {
        let i = this.g_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.g_f.get(this.ConfigBindingType)
    }
    _ng(t) {
        let i = this.C_f.get(t);
        return i = i || 0 !== this.ConfigBindingType ? i : this.C_f.get(this.ConfigBindingType)
    }
}
exports.InputCombinationActionBinding = InputCombinationActionBinding;
//# sourceMappingURL=InputCombinationActionBinding.js.map