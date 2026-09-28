"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputActionBinding = void 0;
const Info_1 = require("../../../Core/Common/Info");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
InputSettings_1 = require("../InputSettings");
InputSettingsManager_1 = require("../InputSettingsManager");
LanguageKeyTransUtils_1 = require("../LanguageKeyTrans/LanguageKeyTransUtils");
InputBindingDefine_1 = require("./InputBindingDefine");
class InputActionBinding
{
    constructor()
    {
        this.ZMe = void 0;
        this.Mne = 0;
        this.Lo = void 0;
        this.eEe = 0;
        this.tEe = [];
        this.iEe = [];
        this.rEe = [];
        this.S_f = new Map;
        this.M_f = new Map;
        this.E_f = new Map;
        this.I_f = new Map;
        this.T_f = new Map;
        this.xWf = 0;
        this.CurrentBindingType = 0
    }
    Initialize(t)
    {
        this.ZMe = t.ActionName;
        this.Lo = t;
        this.Mne = this.Lo.Id;
        this.eEe = this.Lo.ActionType;
        this.CurrentBindingType = t.ExclusiveType;
        this.xWf = t.ExclusiveType;
        for (var [i, e] of t.KeyboardVersionMap) this.S_f.set(i, e);
        for (var [s, n] of t.GamepadVersionMap) this.M_f.set(s, n)
    }
    Clear()
    {
        this.ZMe = void 0;
        this.eEe = 0;
        this.Lo = void 0;
        this.tEe.length = 0;
        this.iEe.length = 0;
        this.rEe.length = 0;
        this.E_f.clear();
        this.I_f.clear();
        this.T_f.clear()
    }
    GetActionName()
    {
        return this.ZMe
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
    GetCurrentPlatformKeyByIndex(t)
    {
        return Info_1.Info.IsInKeyBoard() ? this.GetPcKeyByIndex(t) : Info_1.Info.IsInGamepad() ? this.GetGamepadKeyByIndex(t) : void 0
    }
    GetCurrentPlatformKey()
    {
        return Info_1.Info.IsInKeyBoard() ? this.GetPcKey() : Info_1.Info.IsInGamepad() ? this.GetGamepadKey() : void 0
    }
    GetPcKeyByIndex(t)
    {
        if (this.tEe && !(t >= this.tEe.length)) return InputSettings_1.InputSettings.GetInputActionKey(this.ZMe; this.tEe[t]; this.CurrentBindingType)
    }
    GetPcKey()
    {
        var t = this.tEe[0];
        return InputSettings_1.InputSettings.GetKey(t)
    }
    GetGamepadKeyByIndex(t)
    {
        if (this.iEe && !(t >= this.iEe.length)) return InputSettings_1.InputSettings.GetInputActionKey(this.ZMe; this.iEe[t]; this.CurrentBindingType)
    }
    GetGamepadKey()
    {
        var t = this.iEe[0];
        return InputSettings_1.InputSettings.GetKey(t)
    }
    GetAllPcKeyNameMap(t)
    {
        for (var [i, e] of this.I_f) t.set(i, e)
    }
    GetPcKeyNameList(t)
    {
        for (const i of this.tEe) t.push(i)
    }
    GetPcKeyNameListByBindingType(t, i)
    {
        for (const e of this.I_f.get(i) ?? []) t.push(e)
    }
    GetPcKeyNameListReadonly()
    {
        return this.tEe
    }
    GetAllGamepadKeyNameMap(t)
    {
        for (var [i, e] of this.T_f) t.set(i, e)
    }
    GetGamepadKeyNameList(t)
    {
        for (const i of this.iEe) t.push(i)
    }
    GetGamepadKeyNameListByBindingType(t, i)
    {
        for (const e of this.T_f.get(i) ?? []) t.push(e)
    }
    GetGamepadKeyNameListReadonly()
    {
        return this.iEe
    }
    GetKeyNameList(t)
    {
        for (const i of this.rEe) t.push(i)
    }
    GetKeyNameListByBindingType(t, i)
    {
        for (const e of this.E_f.get(i) ?? []) t.push(e)
    }
    GetCurrentPlatformKeyNameList(t)
    {
        Info_1.Info.IsInKeyBoard() ? this.GetPcKeyNameList(t) : Info_1.Info.IsInGamepad() && this.GetGamepadKeyNameList(t)
    }
    GetCurrentGamepadKeyNameList(t)
    {
        this.GetGamepadKeyNameList(t)
    }
    HasKey(t)
    {
        return InputSettings_1.InputSettings.GetInputActionKeyMapByBindingType(this.ZMe; this.CurrentBindingType).has(t)
    }
    HasAnyKey()
    {
        return 0 < this.rEe.length
    }
    SwitchKeysByBindingType(t)
    {
        var i = this.I_f.get(t) ?? this.I_f.get(0);
        e = this.T_f.get(t) ?? this.T_f.get(0);
        s = [];
        if (i)
            for (const n of i) s.push(n);
        if (e)
            for (const h of e) s.push(h);
        0 < s.length && (this.CurrentBindingType = t; this.SetKeys(s, t); this.xWf = this.CurrentBindingType)
    }
    SetKeys(t, i)
    {
        this.E_f.set(i, t);
        this.CurrentBindingType === i ? (InputSettings_1.InputSettings.SetActionMapping(this.ZMe, t; this.xWf, i); this.rEe = t; this.nEe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActionKeyChanged; this.ZMe)) : (InputSettings_1.InputSettings.SetActionMappingApplyInputSettings(this.ZMe, t, i, !1, !1); this.b_f(i))
    }
    SetKeyboardKeys(t, i)
    {
        var e = this.T_f.get(i) ?? [];
        t = t.concat(e);
        this.SetKeys(t, i)
    }
    SetKeyboardKeysWithoutOriginal(t)
    {
        for (const i of InputBindingDefine_1.inputBindingTypesArray) 0 !== i && this.SetKeyboardKeys(t, i)
    }
    SetGamepadKeys(t, i)
    {
        t = (this.I_f.get(i) ?? []).concat(t);
        this.SetKeys(t, i)
    }
    SetGamepadKeysWithoutOriginal(t)
    {
        for (const i of this.I_f.keys()) 0 !== i && this.SetGamepadKeys(t, i)
    }
    RefreshKeysByActionMappings(i, t)
    {
        var e = this.R_f(t);
        e.length = 0;
        for (let t = i.Num() - 1; 0 <= t; t--)
        {
            var s = i.Get(t).Key.KeyName.toString();
            e.push(s)
        }
        this.CurrentBindingType === t ? (this.rEe = e; this.nEe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActionKeyChanged; this.ZMe)) : this.b_f(t)
    }
    AddKeys(t, i)
    {
        var e = this.R_f(i);
        for (const s of t) t.includes(s) || e.push(s);
        if (this.CurrentBindingType === i)
        {
            for (const n of t) InputSettings_1.InputSettings.AddActionMapping(this.ZMe, n, i, !0);
            this.rEe = e;
            this.nEe()
        }
        else this.b_f(i)
    }
    RemoveKeys(t, i)
    {
        var e = this.R_f(i);
        for (const s of t) e.includes(s) && e.splice(e.indexOf(s), 1);
        if (this.CurrentBindingType === i)
        {
            for (const n of t) InputSettings_1.InputSettings.RemoveActionMapping(this.ZMe, n, i, !0, !0);
            this.rEe = e;
            this.nEe()
        }
        else this.b_f(i)
    }
    ClearAllKeys()
    {
        this.tEe && (this.tEe.length = 0);
        this.iEe && (this.iEe.length = 0);
        this.rEe && (this.rEe.length = 0), InputSettings_1.InputSettings.ClearActionMapping(this.ZMe)
    }
    ResetKeyStateToConfigBaseline()
    {
        this.tEe.length = 0;
        this.iEe.length = 0;
        this.rEe.length = 0;
        this.E_f.clear();
        this.I_f.clear();
        this.T_f.clear();
        this.CurrentBindingType = this.Lo?.ExclusiveType ?? 0;
        this.xWf = this.CurrentBindingType;
        this.ResetVersionMapsFromConfig(), InputSettings_1.InputSettings.ClearActionMapping(this.ZMe)
    }
    ResetVersionMapsFromConfig()
    {
        if (this.S_f.clear(); this.M_f.clear(); this.Lo)
        {
            for (var [t, i] of this.Lo.KeyboardVersionMap) this.S_f.set(t, i);
            for (var [e, s] of this.Lo.GamepadVersionMap) this.M_f.set(e, s)
        }
    }
    GetActionMappingConfig()
    {
        return this.Lo
    }
    GetConfigId()
    {
        return this.Mne
    }
    GetActionMappingType()
    {
        return this.eEe
    }
    b_f(t)
    {
        let i = [];
        e = [];
        var s = this.E_f.get(t) ?? [];
        if (s)
        {
            for (const h of s)
            {
                var n = InputSettings_1.InputSettings.GetKey(h);
                n && (n.IsKeyboardKey || n.IsMouseButton ? i.push(h) : (n.IsGamepadKey || n.IsPcPsTouchPadKey) && e.push(h))
            }
            this.I_f.has(t) || 0 !== i.length || (i = this.I_f.get(0) ?? []);
            s = this.T_f.has(t);
            s || 0 !== e.length || (e = this.T_f.get(0) ?? []);
            this.CurrentBindingType === t && (this.tEe = i; this.iEe = e);
            this.I_f.set(t, i);
            this.T_f.set(t, e)
        }
    }
    nEe()
    {
        this.b_f(this.CurrentBindingType)
    }
    ConvertSort()
    {
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(this.ZMe);
        let n = [];
        n = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? t.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetActionPcKeys(t);
        this.rEe.sort((t, i) =>
        {
            var e = InputSettings_1.InputSettings.IsKeyboardKey(t) || InputSettings_1.InputSettings.IsMouseButton(t);
            s = InputSettings_1.InputSettings.IsKeyboardKey(i) || InputSettings_1.InputSettings.IsMouseButton(i);
            if (e !== s) return e ? -1 : 1;
            if (e === s)
            {
                e = n.indexOf(t);
                s = n.indexOf(i);
                if (-1 !== e && -1 !== s) return e < s ? -1 : 1
            }
            e = InputSettings_1.InputSettings.IsGamepadKey(t);
            return e !== InputSettings_1.InputSettings.IsGamepadKey(i) ? e ? -1 : 1 : 0
        });
        this.SetKeys(this.rEe; this.CurrentBindingType)
    }
    GetKeyNameListToBindingTypeMap()
    {
        return this.E_f
    }
    GetCopyKeyNameListToBindingTypeMap()
    {
        return new Map(this.E_f)
    }
    R_f(t)
    {
        let i = this.E_f.get(t);
        return i || (i = []; this.E_f.set(t, i)), i
    }
}
exports.InputActionBinding = InputActionBinding;
//# sourceMappingURL=InputActionBinding.js.map
