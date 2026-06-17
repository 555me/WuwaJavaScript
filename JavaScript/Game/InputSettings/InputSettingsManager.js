"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputSettingsManager = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    KeySettingAll_1 = require("../../Core/Define/ConfigQuery/KeySettingAll"),
    Net_1 = require("../../Core/Net/Net"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../Core/Utils/StringUtils"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    LocalStorage_1 = require("../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../Common/LocalStorageDefine"),
    Global_1 = require("../Global"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine"),
    InputBindingDefine_1 = require("./Binding/InputBindingDefine"),
    InputSettings_1 = require("./InputSettings"),
    LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils"),
    InputActionMapping_1 = require("./Maping/InputActionMapping"),
    InputAxisMapping_1 = require("./Maping/InputAxisMapping"),
    InputCombinationActionMapping_1 = require("./Maping/InputCombinationActionMapping"),
    InputCombinationAxisMapping_1 = require("./Maping/InputCombinationAxisMapping"),
    CHECK_COMBINATIONACTIONKEYMAP_SAVE_INTERVAL = 1e4;
class InputSettingsManager {
    static get DeviceLang() {
        return this.frh
    }
    static set DeviceLang(t) {
        StringUtils_1.StringUtils.IsBlank(t) ? this.frh = "Default" : this.frh = t
    }
    static Initialize() {
        this.qEe = new InputActionMapping_1.InputActionMapping, this.qEe.Initialize(), this.GEe =
            new InputAxisMapping_1.InputAxisMapping, this.GEe.Initialize(), this.NEe =
            new InputCombinationActionMapping_1.InputCombinationActionMapping, this.OEe =
            new InputCombinationAxisMapping_1.InputCombinationAxisMapping, this.RefreshAllActionKeys(), this
            .RefreshAllAxisKeys(), this.dZa(), this.RefreshCombinationActionKeys(), this
            .RefreshCombinationAxisKeys(), this.j_f(), this.ConvertInputActionSort(), this.psh(), this.vsh()
    }
    static Clear() {
        this.Xkn(), this.$kn(), this.CZa(), this.qEe.Clear(), this.qEe = void 0, this.GEe.Clear(), this.GEe =
            void 0, this.NEe.Clear(), this.NEe = void 0, this.OEe.Clear(), this.OEe = void 0
    }
    static get CheckUseFrenchKeyboard() {
        return "French" === InputSettings_1.InputSettings.GetKeyboardPrimaryLangId()
    }
    static CheckUseFrenchKeyboardLang(t) {
        return "French" === t
    }
    static gZa() {
        this.fZa.clear(), this.pZa.clear();
        for (const t of ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfigList()) StringUtils_1
            .StringUtils.IsBlank(t.FrenchKeyName) || (this.fZa.set(t.KeyName, t.FrenchKeyName), this.pZa.set(t
                .FrenchKeyName, t.KeyName))
    }
    static dZa() {
        var t;
        Platform_1.Platform.IsPcPlatform() ? (this.CurrentDeviceLang = InputSettings_1.InputSettings
            .GetKeyboardPrimaryLangId(), this.frh = this.CurrentDeviceLang, this.gZa(), t = (0, puerts_1
                .toManualReleaseDelegate)(InputSettingsManager.vZa), UE.KuroStaticLibrary
            .BindDeviceLangChangeDelegate(t)) : (this.CurrentDeviceLang = "Default", this.frh = "Default")
    }
    static CZa() {
        Platform_1.Platform.IsPcPlatform() && (UE.KuroStaticLibrary.UnBindDeviceLangChangeDelegate(), (0, puerts_1
            .releaseManualReleaseDelegate)(InputSettingsManager.vZa))
    }
    static yZa(t, i, n) {
        if ("Default" === t && "French" === i) return this.fZa.get(n) || n;
        if ("French" === t && "Default" === i) return this.pZa.get(n) || n;
        let e = n;
        return "Default" !== t && (t = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(t), e = t
            .GetOtherToNormalPcKeysMap(n)), "Default" !== i && (t = LanguageKeyTransUtils_1
            .LanguageKeyTransUtils.GetKeyTrans(i), e = t.GetNormalToOtherPcKeysMap(e)), e
    }
    static EZa(i, n, t) {
        for (const g of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig()) {
            var e = g.ActionName,
                a = this.GetActionBinding(e);
            if (a)
                if (t && !this.V$C.has(e)) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                    "服务器数据不存在Action, 不进行键位切换", ["ActionName", e]);
                else
                    for (var [s, r] of a.GetCopyKeyNameListToBindingTypeMap()) {
                        var o = [];
                        let t = !1;
                        for (const p of r) InputSettings_1.InputSettings.GetKey(p)
                            ?.IsKeyboardKey ? (t = !0, o.push(this.yZa(i, n, p))) : o.push(p);
                        t && InputSettingsManager.SetActionKeysByBindingType(e, o, s)
                    }
        }
    }
    static IZa(i, n, t) {
        for (const u of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig()) {
            var e = u.AxisName,
                a = this.GetAxisBinding(e);
            if (a)
                if (t && !this.H$C.has(e)) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                    "服务器数据不存在Axis, 不进行键位切换", ["AxisName", e]);
                else
                    for (var [s, r] of a.GetCopyKeyNameListToBindingTypeMap()) {
                        var o, g, p = new Map;
                        let t = !1;
                        for ([o, g] of r) InputSettings_1.InputSettings.GetKey(o)
                            ?.IsKeyboardKey ? (t = !0, p.set(this.yZa(i, n, o), g)) : p.set(o, g);
                        t && InputSettingsManager.SetAxisKeys(e, p, s)
                    }
        }
    }
    static QXm(t, i, n) {
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationActionConfig();
        if (e)
            for (const _ of e) {
                var a = _.ActionName,
                    s = this.GetCombinationActionBindingByActionName(a);
                if (s)
                    if (n && !this.j$C.has(a)) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10,
                        "服务器数据不存在组合Action, 不进行键位切换", ["ActionName", a]);
                    else
                        for (var [r, o] of s.GetCopyKeyMapToBindingTypeMap())
                            for (var [g, p] of o) {
                                var u = InputSettings_1.InputSettings.GetKey(g),
                                    c = InputSettings_1.InputSettings.GetKey(p);
                                (u?.IsKeyboardKey || c?.IsKeyboardKey) && (u = this.yZa(t, i, g), c = this.yZa(t, i,
                                    p), u === g && c === p || (InputSettingsManager
                                    .RemoveCombinationActionKeyMap(a, g, p, r), InputSettingsManager
                                    .AddCombinationActionKeyMap(a, u, c, r)))
                            }
            }
    }
    static ChangeActionAndAxisPcKeys(t, i = !1) {
        var n;
        this.frh !== t && (n = this.frh, Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "识别到键盘设备切换", [
                    "上次键盘设备语种", n
                ], ["当前键盘设备语种", t]), ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData
                ?.AddAllowChangeKeyReason("OnDeviceLangChange"), this.frh = t, this.EZa(n, t, i), this.IZa(n, t, i),
                this.QXm(n, t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDeviceLangChange),
                ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.RemoveAllowChangeKeyReason(
                    "OnDeviceLangChange"), Net_1.Net.IsServerConnected()) && ControllerHolder_1.ControllerHolder
            .InputSettingsController?.InputSettingUpdateRequest(!1)
    }
    static ResetDefaultInputKey() {
        this.ClearAllKeys(), this.RefreshAllActionKeys(), this.RefreshAllAxisKeys(), this
            .RefreshCombinationActionKeys(), this.RefreshCombinationAxisKeys(), InputSettings_1.InputSettings
            .SaveKeyMappings()
    }
    static ClearAllKeys() {
        this.qEe?.ClearAllActionKeys(), this.GEe?.ClearAllAxisKeys(), this.ClearCombinationActionKeyMap(), this
        .mrh()
    }
    static RefreshAllActionKeys() {
        for (const i of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig()) {
            var t = i.ActionName;
            this.I2g.add(t), this.Ksh(t, i, i.ExclusiveType)
        }
    }
    static Ksh(t, i, n) {
        let e = [];
        e = InputSettingsManager.CheckUseFrenchKeyboard ? i.FrancePcKeys : LanguageKeyTransUtils_1
            .LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang)
            .GetActionPcKeys(i);
        i = i.GamepadKeys, i = e.concat(i);
        InputSettingsManager.SetActionKeysByBindingType(t, i, n)
    }
    static RefreshAllAxisKeys() {
        for (const i of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig()) {
            var t = i.AxisName;
            this.$sh(t, i, i.ExclusiveType)
        }
    }
    static $sh(t, i, n) {
        let e = new Map;
        e = InputSettingsManager.CheckUseFrenchKeyboard ? i.FrancePcKeys : LanguageKeyTransUtils_1
            .LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang)
            .GetAxisPcKeys(i);
        var a, s, r, o, i = i.GamepadKeys,
            g = new Map;
        for ([a, s] of e) g.set(a, s);
        for ([r, o] of i) g.set(r, o);
        InputSettingsManager.SetAxisKeys(t, g, n)
    }
    static ResetActionKeyByName(t, i) {
        var n = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(t);
        n ? this.Ksh(t, n, i) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 74, "Action按键配置不存在", [
            "ActionName", t
        ])
    }
    static ResetAxisKeyByName(t, i) {
        var n = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAxisMappingConfigByAxisName(t);
        n ? this.$sh(t, n, i) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 74, "Axis按键配置不存在", [
            "AxisName", t
        ])
    }
    static ResetCombinationActionKeyByName(t, i, n) {
        var e, a, s, r;
        for ([e, a] of [...this.kEe.get(t) ?? []]) this.RemoveCombinationActionKeyMap(t, e, a, n);
        InputSettingsManager.IsOriginalCombinationActionName(t, i) && ((i = ConfigManager_1.ConfigManager
            .InputSettingsConfig.GetCombinationActionConfigByActionName(t)) ? (s = this.Spm.get(1), r = this
            .Spm.get(2), InputSettingsManager.KXm(i, s, r, n)) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "InputSettings", 74, "组合Action按键配置不存在", ["ActionName", t]))
    }
    static GetBindTypeByExclusiveType(t) {
        return this.$_f.get(t) ?? 0
    }
    static GetExclusiveTypeByBindingType(t) {
        for (var [i, n] of this.$_f)
            if (n === t) return i;
        return 0
    }
    static GetActionBinding(t) {
        return this.qEe.GetActionBinding(t)
    }
    static GetActionBindingMap() {
        return this.qEe.GetActionBindingMap()
    }
    static GetActionBindingByConfigId(t) {
        return this.qEe.GetActionBindingByConfigId(t)
    }
    static CheckGetActionKeyIconPath(t) {
        var i = t.GetCurrentPlatformKey();
        if (i) {
            var n = i.GetKeyIconPath();
            if (!StringUtils_1.StringUtils.IsEmpty(n)) return n;
            Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "此按键配置了空的图标路径", ["KeyName", i
            .GetKeyName()])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "Action找不到对应按键", ["ActionName", t
            .GetActionName()
        ], ["KeyName", void 0])
    }
    static GetActionBindingByActionMappingType(t) {
        return this.qEe.GetActionBindingByActionMappingType(t)
    }
    static SetActionKeysByBindingType(t, i, n) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Action按键", ["actionName", t]), this.qEe
            .SetKeys(t, i, n)
    }
    static SetActionKeys(t, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Action按键", ["actionName", t]);
        var n = this.qEe.GetActionBinding(t);
        n ? this.qEe.SetKeys(t, i, n.CurrentBindingType) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "InputSettings", 10, "设置Action按键时，找不到对应Action", ["actionName", t])
    }
    static RefreshActionKeys(t, i, n) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "刷新Action按键", ["actionName", t]), this.qEe
            .RefreshKeysByActionMappings(t, i, n)
    }
    static GetAxisBinding(t) {
        return this.GEe.GetAxisBinding(t)
    }
    static GetAxisBindingMap() {
        return this.GEe.GetAxisBindingMap()
    }
    static GetAxisBindingByAxisMappingType(t) {
        return this.GEe.GetAxisBindingByAxisMappingType(t)
    }
    static CheckGetAxisKeyIconPath(t) {
        var i = t.GetCurrentPlatformKey();
        if (i) {
            var n = i.GetKeyIconPath();
            if (!StringUtils_1.StringUtils.IsEmpty(n)) return n;
            Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "此按键配置了空的图标路径", ["KeyName", i.KeyName])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "Axis找不到对应按键", ["AxisName", t
            .GetAxisName()
        ], ["KeyName", void 0])
    }
    static ContainAxisKeyByType(t, i) {
        for (const n of this.GEe.GetAxisBindingByAxisMappingType(t))
            if (n.HasKey(i)) return {
                IsContain: !0,
                ContainAxisBinding: n
            };
        return {
            IsContain: !1,
            ContainAxisBinding: void 0
        }
    }
    static SetAxisKeys(t, i, n) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Axis按键", ["axisName", t]), this.GEe.SetKeys(
            t, i, n)
    }
    static RefreshAxisKeys(t, i, n) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "刷新Axis按键", ["axisName", t]), this.GEe
            .RefreshKeys(t, i, n)
    }
    static RefreshCombinationActionKeys() {
        this.ClearCombinationActionKeyMap(), this.kEe.clear(), this.Ykn(), this.drh()
    }
    static drh() {
        this.Spm.clear();
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationActionConfig();
        if (t) {
            this.JvC.clear();
            for (const e of t) this.JvC.add(e.ActionName);
            var i = new Set,
                n = new Set;
            for (const a of t) InputSettingsManager.KXm(a, i, n, a.ExclusiveType);
            this.Spm.set(1, i), this.Spm.set(2, n)
        }
    }
    static KXm(t, i, n, e) {
        var a, s, r, o, g = t.ActionName;
        let p = new Map;
        for ([a, s] of p = InputSettingsManager.CheckUseFrenchKeyboard ? t.FrancePcKeys : LanguageKeyTransUtils_1
            .LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang)
            .GetCombinationActionPcKeys(t)) this.AddCombinationActionKeyMap(g, a, s, e)
            ?.SetKeyboardVersionMap(t.KeyboardVersionMap), i.add(g);
        for ([r, o] of t.GamepadKeys) this.AddCombinationActionKeyMap(g, r, o, e)
            ?.SetGamepadVersionMap(t.GamepadVersionMap), n.add(g)
    }
    static SetCombinationActionKeyboardKeys(t, i, n) {
        var e = this.GetCombinationActionBindingByActionName(t);
        if (e) {
            var a, s, r, o, g = new Map;
            e.GetPcKeyNameMap(g, n);
            for ([a, s] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, a, s, n);
            for ([r, o] of i) InputSettingsManager.AddCombinationActionKeyMap(t, r, o, n);
            return e
        }
    }
    static SetOrAddCombinationActionKeyboardKeys(t, i, n) {
        var e, a, s = this.GetCombinationActionBindingByActionName(t);
        if (s) {
            var r, o, g = new Map;
            s.GetPcKeyNameMap(g, n);
            for ([r, o] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, r, o, n)
        }
        for ([e, a] of i) InputSettingsManager.AddCombinationActionKeyMap(t, e, a, n);
        return s
    }
    static SetCombinationActionGamepadKeys(t, i, n) {
        var e = this.GetCombinationActionBindingByActionName(t);
        if (e) {
            var a, s, r = new Map;
            e.GetGamepadKeyNameMapByBindingType(r, n);
            for ([a, s] of r) InputSettingsManager.RemoveCombinationActionKeyMap(t, a, s, n);
            if (0 < i.size)
                for (var [o, g] of i) InputSettingsManager.AddCombinationActionKeyMap(t, o, g, n);
            else InputSettingsManager.AddCombinationActionKeyMapEmptyData(t, n);
            return e
        }
    }
    static SetOrAddCombinationActionGamepadKeys(t, i, n) {
        var e, a, s = this.GetCombinationActionBindingByActionName(t);
        if (s) {
            var r, o, g = new Map;
            s.GetGamepadKeyNameMapByBindingType(g, n);
            for ([r, o] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, r, o, n)
        }
        for ([e, a] of i) InputSettingsManager.AddCombinationActionKeyMap(t, e, a, n);
        return s
    }
    static ConvertInputActionSort() {
        var t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .IsConvertInputActionSort, !1);
        if (!t && this.qEe) {
            for (const i of (this.qEe?.GetActionBindingMap())
                    .values()) i.ConvertSort();
            InputSettings_1.InputSettings.SaveKeyMappings(), LocalStorage_1.LocalStorage.SetGlobal(
                LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInputActionSort, !0)
        }
    }
    static psh() {
        LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInput, !1) || (
            this.Msh(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .IsConvertInput, !0))
    }
    static vsh() {
        LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsSavedKeyMappings, !1) ||
            (InputSettings_1.InputSettings.SaveKeyMappings(), LocalStorage_1.LocalStorage.SetGlobal(
                LocalStorageDefine_1.ELocalStorageGlobalKey.IsSavedKeyMappings, !0))
    }
    static Msh() {
        var t, i = this.GetActionBinding(InputMappingsDefine_1.actionMappings.幻象2);
        i && i.HasKey("Gamepad_LeftTrigger") && (t = this.GetCombinationActionBindingByActionName(
            InputMappingsDefine_1.actionMappings.幻象2)) && t.HasKey("Gamepad_LeftShoulder",
            "Gamepad_FaceButton_Left", 0) && (i.RemoveKeys(["Gamepad_LeftTrigger"], 0), (t = this
                .GetActionBinding(InputMappingsDefine_1.actionMappings.瞄准)) && !t.HasKey(
            "Gamepad_LeftTrigger") && t.AddKeys(["Gamepad_LeftTrigger"], 0), i = this
            .GetCombinationActionBindingByActionName(InputMappingsDefine_1.actionMappings.瞄准)) && (t = new Map,
            i.GetGamepadKeyNameMapByBindingType(t, 0), "Gamepad_FaceButton_Left" === t.get(
                "Gamepad_LeftShoulder")) && i.RemoveKey("Gamepad_LeftShoulder", 0)
    }
    static ClearCombinationActionKeyMap() {
        var t, i;
        for ([t, i] of new Map(this.kEe)) {
            var n = this.GetCombinationActionBindingByActionName(t);
            if (n)
                for (const e of i) InputSettingsManager.RemoveCombinationActionKeyMap(t, e[0], e[1], n
                    .CurrentBindingType)
        }
        this.NEe?.Clear(), this.kEe.clear()
    }
    static AddCombinationActionKeyMap(t, i, n, e) {
        var a = this.FEe(t, i, n, e),
            e = this.kEe.get(t),
            s = [i, n];
        if (e) {
            for (var [r, o] of e)
                if (r === i && o === n) return a;
            e.push(s)
        } else this.kEe.set(t, [s]);
        return this.Ykn(), a
    }
    static AddCombinationActionKeyMapEmptyData(t, i) {
        var n = this.TryGetCombinationActionBinding(t);
        n && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键空数据", ["ActionName", t], [
            "bindingType", i
        ]), n.AddKeyEmptyData(i), this.Ykn())
    }
    static FEe(t, i, n, e) {
        t = this.TryGetCombinationActionBinding(t);
        if (t) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键", ["ActionName", t
                .GetActionName()
            ], ["mainKeyName", i], ["secondaryKeyName", n], ["bindingType", e]), this.NEe?.AddKey(t, i, n, e),
            InputSettings_1.InputSettings.NewInputCombinationActionKey(t.GetActionName(), i, n), t
    }
    static TryGetCombinationActionBinding(t) {
        let i = this.GetCombinationActionBindingByActionName(t);
        var n, e;
        return i || (n = this.JvC.has(t), e = this.I2g.has(t), (i = this.NEe.NewCombinationActionBinding(t, 0, n ||
                !e))
            .InitializeBindingType(InputSettingsManager.CurrentBindingType)), i
    }
    static RemoveCombinationActionKeyMap(t, i, n, e) {
        this.VEe(t, i, n, e);
        var a = this.kEe.get(t);
        if (a) {
            var s = [];
            for (let t = 0; t < a.length; t++) {
                var r = a[t];
                r[0] === i && r[1] === n && s.push(t)
            }
            for (const o of s) a.splice(o, 1);
            a.length <= 0 && this.kEe.delete(t)
        } else this.kEe.delete(t);
        this.Ykn()
    }
    static VEe(t, i, n, e) {
        t = this.GetCombinationActionBindingByActionName(t);
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "删除组合键按键", ["ActionName", t
            .GetActionName()
        ], ["RemoveMainKey", i], ["RemoveSecondaryKeyName", n], ["bindingType", e]), this.NEe?.RemoveKey(t,
            i, n, e), InputSettings_1.InputSettings.RemoveCombinationActionMapping(t.GetActionName(), i, n))
    }
    static AddCombinationAxisKeyMap(t, i, n, e) {
        return this.W_f(t, i, n, e)
    }
    static W_f(t, i, n, e) {
        var a = this.GetCombinationAxisBindingByAxisName(t);
        if (a) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键", ["AxisName", t], [
                "mainKeyName", n
            ], ["secondaryKeyName", i]), this.OEe?.AddKeyMap(a, i, n, e), InputSettings_1.InputSettings
            .NewInputCombinationActionKey(t, n, i), a
    }
    static RemoveCombinationAxisKeyMap(t, i, n, e) {
        this.Q_f(t, i, n, e)
    }
    static Q_f(t, i, n, e) {
        var a = this.GetCombinationAxisBindingByAxisName(t);
        a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "删除组合键按键", ["AxisName", t], [
                "RemoveMainKey", n
            ], ["RemoveSecondaryKeyName", i]), this.OEe?.RemoveKeyMap(a, i, n, e), InputSettings_1.InputSettings
            .RemoveCombinationAxisMapping(t, n, i))
    }
    static K_f(t, i) {
        var n, e, a = t.GetActionName(),
            a = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(a);
        a && (n = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType), 1 !== i.InputControllerType &&
            0 !== i.InputControllerType || (e = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this
                    .CurrentDeviceLang)
                .GetActionPcKeys(a), 0 === n ? t.SetKeyboardKeysWithoutOriginal(e) : t.SetKeyboardKeys(e, n)),
            2 !== i.InputControllerType && 0 !== i.InputControllerType || (0 === n ? t
                .SetGamepadKeysWithoutOriginal(a.GamepadKeys) : t.SetGamepadKeys(a.GamepadKeys, n)))
    }
    static X_f(t, i) {
        var n, e, a = t.GetAxisName(),
            a = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAxisMappingConfigByAxisName(a);
        a && (n = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType), 1 !== i.InputControllerType &&
            0 !== i.InputControllerType || (e = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this
                    .CurrentDeviceLang)
                .GetAxisPcKeys(a), 0 === n ? t.SetKeyboardKeysWithoutOriginal(e) : t.SetKeyboardKeys(e, n)),
            2 !== i.InputControllerType && 0 !== i.InputControllerType || (0 === n ? t
                .SetGamepadKeysWithoutOriginal(a.GamepadKeys) : t.SetGamepadKeys(a.GamepadKeys, n)))
    }
    static Y_f(t, i, n, e) {
        var a, s, r, o, g = new Map,
            p = t.GetActionName();
        e ? t.GetGamepadKeyNameMapByBindingType(g, i) : t.GetPcKeyNameMap(g, i);
        for ([a, s] of g) InputSettingsManager.RemoveCombinationActionKeyMap(p, a, s, i);
        for ([r, o] of n) InputSettingsManager.AddCombinationActionKeyMap(p, r, o, i)
    }
    static z_f(t, i) {
        var n = t.GetActionName(),
            e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(n);
        if (e) {
            const s = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType);
            if (1 === i.InputControllerType || 0 === i.InputControllerType) {
                var a = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang)
                    .GetCombinationActionPcKeys(e);
                if (0 === s)
                    for (const s of InputBindingDefine_1.inputBindingTypesArray) 0 !== s && InputSettingsManager
                        .Y_f(t, s, a, !1);
                else InputSettingsManager.Y_f(t, s, a, !1)
            }
            if (2 === i.InputControllerType || 0 === i.InputControllerType) {
                const i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(
                    n);
                if (0 === s)
                    for (const s of InputBindingDefine_1.inputBindingTypesArray) 0 !== s && InputSettingsManager
                        .Y_f(t, s, i.GamepadKeys, !0);
                else InputSettingsManager.Y_f(t, s, i.GamepadKeys, !0)
            }
        }
    }
    static J_f(t, i, n, e) {
        var a, s, r, o, g = new Map,
            p = t.GetAxisName();
        e ? t.GetGamepadKeyNameMap(g, i) : t.GetPcKeyNameMap(g, i);
        for ([a, s] of g) InputSettingsManager.RemoveCombinationAxisKeyMap(p, a, s, i);
        for ([r, o] of n) InputSettingsManager.AddCombinationAxisKeyMap(p, r, o, i)
    }
    static Z_f(t, i) {
        var n = t.GetAxisName(),
            e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationAxisConfigByAxisName(n);
        if (e) {
            const a = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType);
            if (1 === i.InputControllerType || 0 === i.InputControllerType)
                if (0 === a)
                    for (const a of InputBindingDefine_1.inputBindingTypesArray) 0 !== a && InputSettingsManager
                        .J_f(t, a, e.PcKeyMap, !1);
                else InputSettingsManager.J_f(t, a, e.PcKeyMap, !1);
            if (2 === i.InputControllerType || 0 === i.InputControllerType) {
                const i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationAxisConfigByAxisName(n);
                if (0 === a)
                    for (const a of InputBindingDefine_1.inputBindingTypesArray) 0 !== a && InputSettingsManager
                        .J_f(t, a, i.GamepadKeyMap, !0);
                else InputSettingsManager.J_f(t, a, i.GamepadKeyMap, !0)
            }
        }
    }
    static ZvC(t, i, n) {
        let e = t.get(i);
        e || (e = new Set, t.set(i, e)), e.add(n)
    }
    static eyC(t) {
        let i = this.tyC.get(t.ExclusiveType);
        i || (i = new Map, this.tyC.set(t.ExclusiveType, i)), 0 !== t.InputControllerType ? this.ZvC(i, t
            .InputControllerType, t.ActionOrAxisName) : (this.ZvC(i, 1, t.ActionOrAxisName), this.ZvC(i, 2, t
            .ActionOrAxisName))
    }
    static j_f() {
        this.tyC.clear();
        for (const n of KeySettingAll_1.configKeySettingAll.GetConfigList()) {
            var t, i = n.ActionOrAxisName;
            StringUtils_1.StringUtils.IsBlank(i) || (1 === n.ActionOrAxis ? ((t = InputSettingsManager
                    .GetCombinationActionBindingByActionName(i)) && InputSettingsManager.z_f(t, n), (t =
                    InputSettingsManager.GetActionBinding(i)) && InputSettingsManager.K_f(t, n), this.eyC(
                n)) : ((t = InputSettingsManager.GetCombinationAxisBindingByAxisName(i)) &&
                InputSettingsManager.Z_f(t, n), (i = InputSettingsManager.GetAxisBinding(i)) &&
                InputSettingsManager.X_f(i, n)))
        }
    }
    static GetCombinationActionBindingByKeyName(t, i) {
        return this.NEe.GetCombinationActionBindingByKeyName(t, i)
    }
    static GetCombinationActionBindingByActionName(t) {
        return this.NEe.GetCombinationActionBindingByActionName(t)
    }
    static GetCombinationActionBindingMap() {
        return this.NEe.GetCombinationActionBindingMap()
    }
    static IsCombinationActionMainKey(t) {
        return this.NEe.IsMainKey(t)
    }
    static IsCombinationAction(t, i) {
        var n = this.GetCombinationActionBindingByKeyName(t, i),
            e = ModelManager_1.ModelManager.InputModel.GetCurrentInputData()
            ?.KeyBindingType ?? 0;
        if (n && !(n.size <= 0))
            for (var [, a] of n)
                if (a.HasKey(t, i, e)) return !0;
        return !1
    }
    static RefreshCombinationAxisKeys() {
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationAxisConfig();
        if (t)
            for (const i of t) this.OEe?.NewCombinationAxisBinding(i)
    }
    static mrh() {
        this.OEe?.Clear()
    }
    static GetCombinationAxisBindingByKeyName(t, i) {
        return this.OEe.GetCombinationAxisBindingByKeyName(t, i)
    }
    static GetCombinationAxisBindingMapByMainKeyName(t) {
        return this.OEe.GetCombinationAxisBindingMapByMainKeyName(t)
    }
    static GetCombinationAxisBindingByAxisName(t) {
        return this.OEe.GetCombinationAxisBindingByAxisName(t)
    }
    static GetCombinationAxisBindingMap() {
        return this.OEe.GetCombinationAxisBindingMap()
    }
    static IsCombinationAxisMainKey(t) {
        return this.OEe.IsMainKey(t)
    }
    static IsCombinationAxis(t, i) {
        t = this.GetCombinationAxisBindingByKeyName(t, i);
        return !(!t || t.length <= 0)
    }
    static GetActionKeyDisplayData(t, i) {
        var n = Global_1.Global.CharacterController.GetCurrentPlatformCustomActionKeyNameList(i);
        if (n) return t.RefreshInput(i, n), !0;
        n = InputSettingsManager.GetCombinationActionBindingByActionName(i);
        if (n) {
            var e = new Map;
            if (n.GetCurrentPlatformKeyNameMap(e), e && 0 < e.size) return t.RefreshCombinationInput(i, e), !0
        }
        n = InputSettingsManager.GetActionBinding(i);
        if (n) {
            e = [];
            if (n.GetCurrentPlatformKeyNameList(e), 1 === e.length && "Gamepad_Invalid" === e[0]) return !1;
            if (0 < e.length) return t.RefreshInput(i, e), !0
        }
        return !1
    }
    static GetAxisKeyDisplayData(t, i) {
        var n = InputSettingsManager.GetCombinationAxisBindingByAxisName(i);
        if (n) {
            var e = new Map;
            if (n.GetCurrentPlatformKeyNameMap(e), e && 0 < e.size) return t.RefreshCombinationInput(i, e), !0
        }
        n = InputSettingsManager.GetAxisBinding(i);
        if (n) {
            e = [];
            if (n.GetCurrentPlatformKeyNameList(e), 0 < e.length) return t.RefreshInput(i, e), !0
        }
        return !1
    }
    static SwitchKeysByBindingType(t) {
        InputSettingsManager.CurrentBindingType = t, ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData
            ?.AddChangeKeyReason(2), InputSettingsManager.ogg.Start(), this.NEe.SwitchKeysByBindingType(t),
            InputSettingsManager.ogg.Stop(), InputSettingsManager.ngg.Start(), this.OEe.SwitchKeysByBindingType(t),
            InputSettingsManager.ngg.Stop(), InputSettingsManager.igg.Start(), this.qEe.SwitchKeysByBindingType(t),
            InputSettingsManager.igg.Stop(), InputSettingsManager.rgg.Start(), this.GEe.SwitchKeysByBindingType(t),
            InputSettingsManager.rgg.Stop(), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData
            ?.RemoveChangeKeyReason(2)
    }
    static IsOriginalCombinationActionName(t, i) {
        i = this.Spm.get(i);
        return !!i && i.has(t)
    }
    static IsNotInSettingsCombinationAction(t, i, n) {
        return !(!this.IsOriginalCombinationActionName(t, n) || (i = (i = this.tyC.get(i)) && i.get(n)) && i.has(t))
    }
    static Ykn() {
        this.Jkn = !0, this.zkn()
    }
    static zkn() {
        this.Zkn() || (this.eFn = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.$kn() && this.Xkn()
        }, CHECK_COMBINATIONACTIONKEYMAP_SAVE_INTERVAL))
    }
    static Xkn() {
        void 0 !== this.eFn && (TimerSystem_1.GameplayTimerSystem.Remove(this.eFn), this.eFn = void 0)
    }
    static Zkn() {
        return void 0 !== this.eFn
    }
    static $kn() {
        return !(!this.Jkn || (LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
            .CombineAction, this.kEe), this.Jkn = !1))
    }
    static AddServerExistingAction(t) {
        this.V$C.add(t)
    }
    static AddServerExistingAxisName(t) {
        this.H$C.add(t)
    }
    static AddServerExistingCombinationActionName(t) {
        this.j$C.add(t)
    }
    static ClearServerExistingData() {
        this.V$C.clear(), this.H$C.clear(), this.j$C.clear()
    }
}
exports.InputSettingsManager = InputSettingsManager, (_a = InputSettingsManager)
    .qEe = void 0, InputSettingsManager.GEe = void 0, InputSettingsManager.NEe = void 0, InputSettingsManager.OEe =
    void 0, InputSettingsManager.kEe = new Map, InputSettingsManager.Jkn = void 0, InputSettingsManager.eFn = void 0,
    InputSettingsManager.Spm = new Map, InputSettingsManager.fZa = new Map, InputSettingsManager.pZa = new Map,
    InputSettingsManager.$_f = new Map([
        [0, 0],
        [2, 1]
    ]), InputSettingsManager.frh = "", InputSettingsManager.CurrentDeviceLang = "Default", InputSettingsManager
    .CurrentBindingType = 0, InputSettingsManager.igg = Stats_1.Stat.Create("InputSettingsManager.ActionSwitchKeys"),
    InputSettingsManager.rgg = Stats_1.Stat.Create("InputSettingsManager.AxisSwitchKeys"), InputSettingsManager.ogg =
    Stats_1.Stat.Create("InputSettingsManager.CombinationActionSwitchKeys"), InputSettingsManager.ngg = Stats_1.Stat
    .Create("InputSettingsManager.CombinationAxisSwitchKeys"), InputSettingsManager.I2g = new Set, InputSettingsManager
    .JvC = new Set, InputSettingsManager.tyC = new Map, InputSettingsManager.vZa = () => {
        var t = InputSettings_1.InputSettings.GetKeyboardPrimaryLangId();
        _a.CurrentDeviceLang = t, _a.ChangeActionAndAxisPcKeys(t)
    }, InputSettingsManager.V$C = new Set, InputSettingsManager.H$C = new Set, InputSettingsManager.j$C = new Set;
//# sourceMappingURL=InputSettingsManager.js.map
