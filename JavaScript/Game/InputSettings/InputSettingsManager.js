"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputSettingsManager = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../Core/Common/Log");
Stats_1 = require("../../Core/Common/Stats");
KeySettingAll_1 = require("../../Core/Define/ConfigQuery/KeySettingAll");
Net_1 = require("../../Core/Net/Net");
TimerSystem_1 = require("../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../Core/Utils/StringUtils");
Platform_1 = require("../../Launcher/Platform/Platform");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
LocalStorage_1 = require("../Common/LocalStorage");
LocalStorageDefine_1 = require("../Common/LocalStorageDefine");
Global_1 = require("../Global");
ConfigManager_1 = require("../Manager/ConfigManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine");
InputBindingDefine_1 = require("./Binding/InputBindingDefine");
InputSettings_1 = require("./InputSettings");
LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
InputActionMapping_1 = require("./Maping/InputActionMapping");
InputAxisMapping_1 = require("./Maping/InputAxisMapping");
InputCombinationActionMapping_1 = require("./Maping/InputCombinationActionMapping");
InputCombinationAxisMapping_1 = require("./Maping/InputCombinationAxisMapping");
CHECK_COMBINATIONACTIONKEYMAP_SAVE_INTERVAL = 1e4;
class InputSettingsManager
{
    static get DeviceLang()
    {
        return this.frh
    }
    static set DeviceLang(t)
    {
        StringUtils_1.StringUtils.IsBlank(t) ? this.frh = "Default" : this.frh = t
    }
    static Initialize()
    {
        this.qEe = new InputActionMapping_1.InputActionMapping;
        this.qEe.Initialize();
        this.GEe = new InputAxisMapping_1.InputAxisMapping;
        this.GEe.Initialize();
        this.NEe = new InputCombinationActionMapping_1.InputCombinationActionMapping;
        this.OEe = new InputCombinationAxisMapping_1.InputCombinationAxisMapping;
        this.RefreshAllActionKeys();
        this.RefreshAllAxisKeys();
        this.dZa();
        this.RefreshCombinationActionKeys();
        this.RefreshCombinationAxisKeys();
        this.j_f();
        this.RebuildCurrentCombinationRuntimeMappings();
        this.ConvertInputActionSort();
        this.psh();
        this.vsh()
    }
    static Clear()
    {
        this.Xkn();
        this.$kn();
        this.CZa();
        this.qEe.Clear();
        this.qEe = void 0;
        this.GEe.Clear();
        this.GEe = void 0;
        this.NEe.Clear();
        this.NEe = void 0;
        this.OEe.Clear();
        this.OEe = void 0
    }
    static get CheckUseFrenchKeyboard()
    {
        return "French" === InputSettings_1.InputSettings.GetKeyboardPrimaryLangId()
    }
    static CheckUseFrenchKeyboardLang(t)
    {
        return "French" === t
    }
    static gZa()
    {
        this.fZa.clear();
        this.pZa.clear();
        for (const t of ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfigList()) StringUtils_1.StringUtils.IsBlank(t.FrenchKeyName) || (this.fZa.set(t.KeyName, t.FrenchKeyName); this.pZa.set(t.FrenchKeyName, t.KeyName))
    }
    static dZa()
    {
        var t;
        Platform_1.Platform.IsPcPlatform() ? (this.CurrentDeviceLang = InputSettings_1.InputSettings.GetKeyboardPrimaryLangId(); this.frh = this.CurrentDeviceLang; this.gZa(); t = (0, puerts_1.toManualReleaseDelegate)(InputSettingsManager.vZa), UE.KuroStaticLibrary.BindDeviceLangChangeDelegate(t)) : (this.CurrentDeviceLang = "Default"; this.frh = "Default")
    }
    static CZa()
    {
        Platform_1.Platform.IsPcPlatform() && (UE.KuroStaticLibrary.UnBindDeviceLangChangeDelegate(), (0, puerts_1.releaseManualReleaseDelegate)(InputSettingsManager.vZa))
    }
    static yZa(t, i, e)
    {
        if ("Default" === t && "French" === i) return this.fZa.get(e) || e;
        if ("French" === t && "Default" === i) return this.pZa.get(e) || e;
        let n = e;
        return "Default" !== t && (t = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(t); n = t.GetOtherToNormalPcKeysMap(e)), "Default" !== i && (t = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(i); n = t.GetNormalToOtherPcKeysMap(n)), n
    }
    static EZa(i, e)
    {
        for (const o of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig())
        {
            var n = o.ActionName;
            t = this.GetActionBinding(n);
            if (t)
                for (var [a, s] of t.GetCopyKeyNameListToBindingTypeMap())
                {
                    var r = [];
                    let t = !1;
                    for (const g of s) InputSettings_1.InputSettings.GetKey(g)?.IsKeyboardKey ? (t = !0, r.push(this.yZa(i, e, g))) : r.push(g);
                    t && InputSettingsManager.SetActionKeysByBindingType(n, r, a)
                }
        }
    }
    static IZa(i, e)
    {
        for (const p of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig())
        {
            var n = p.AxisName;
            t = this.GetAxisBinding(n);
            if (t)
                for (var [a, s] of t.GetCopyKeyNameListToBindingTypeMap())
                {
                    var r, o;
                    g = new Map;
                    let t = !1;
                    for ([r, o] of s) InputSettings_1.InputSettings.GetKey(r)?.IsKeyboardKey ? (t = !0, g.set(this.yZa(i, e, r), o)) : g.set(r, o);
                    t && InputSettingsManager.SetAxisKeys(n, g, a)
                }
        }
    }
    static QXm(t, i)
    {
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationActionConfig();
        if (e)
            for (const c of e)
            {
                var n = c.ActionName;
                a = this.GetCombinationActionBindingByActionName(n);
                if (a)
                    for (var [s, r] of a.GetCopyKeyMapToBindingTypeMap())
                        for (var [o, g] of r)
                        {
                            var p = InputSettings_1.InputSettings.GetKey(o);
                            u = InputSettings_1.InputSettings.GetKey(g);
                            (p?.IsKeyboardKey || u?.IsKeyboardKey) && (p = this.yZa(t, i, o); u = this.yZa(t, i, g); p === o && u === g || (InputSettingsManager.RemoveCombinationActionKeyMap(n, o, g, s), InputSettingsManager.AddCombinationActionKeyMap(n, p, u, s)))
                        }
            }
    }
    static ChangeActionAndAxisPcKeys(t)
    {
        var i;
        this.frh !== t && (i = this.frh, Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "识别到键盘设备切换", ["上次键盘设备语种", i], ["当前键盘设备语种", t]), ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.AddAllowChangeKeyReason("OnDeviceLangChange"); this.frh = t; this.EZa(i, t); this.IZa(i, t); this.QXm(i, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDeviceLangChange), ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.RemoveAllowChangeKeyReason("OnDeviceLangChange"), Net_1.Net.IsServerConnected()) && ControllerHolder_1.ControllerHolder.InputSettingsController?.InputSettingUpdateRequest()
    }
    static ConvertAppliedServerKeyboardOverrides(t, i)
    {
        if (!Platform_1.Platform.IsPcPlatform() || t === i) return this.DeviceLang = i, !1;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "服务端存储的键盘布局与本地布局不一致，转换服务端键盘覆盖项", ["服务端存储布局", t], ["本地布局", i]), ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.AddAllowChangeKeyReason("OnDeviceLangChange");
        try
        {
            this.KfM(t, i);
            this.QfM(t, i);
            this.XfM(t, i);
            this.YfM(t, i)
        }
        finally
        {
            this.DeviceLang = i, ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData?.RemoveAllowChangeKeyReason("OnDeviceLangChange")
        }
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDeviceLangChange), !0
    }
    static zfM(t, i, e)
    {
        return InputSettings_1.InputSettings.GetKey(e)?.IsKeyboardKey ? this.yZa(t, i, e) : e
    }
    static KfM(i, e)
    {
        for (var [t, n] of this.JfM)
        {
            var a = this.GetActionBinding(t);
            if (a)
                for (const g of n)
                {
                    var s = [];
                    r = (a.GetPcKeyNameListByBindingType(s, g), []);
                    let t = !1;
                    for (const p of s)
                    {
                        var o = this.zfM(i, e, p);
                        o !== p && (t = !0), r.push(o)
                    }
                    t && a.SetKeyboardKeys(r, g)
                }
        }
    }
    static QfM(i, e)
    {
        for (var [t, n] of this.ZfM)
        {
            var a = this.GetAxisBinding(t);
            if (a)
                for (const u of n)
                {
                    var s, r;
                    o = new Map;
                    g = (a.GetPcKeyScaleMap(o, u), new Map);
                    let t = !1;
                    for ([s, r] of o)
                    {
                        var p = this.zfM(i, e, s);
                        p !== s && (t = !0), g.set(p, r)
                    }
                    t && a.SetKeyboardKeys(g, u)
                }
        }
    }
    static XfM(i, e)
    {
        for (var [t, n] of this.eCM)
        {
            var a = this.GetCombinationActionBindingByActionName(t);
            if (a)
                for (const c of n)
                {
                    var s, r;
                    o = new Map;
                    g = (a.GetPcKeyNameMap(o, c), new Map);
                    let t = !1;
                    for ([s, r] of o)
                    {
                        var p = this.zfM(i, e, s);
                        u = this.zfM(i, e, r);
                        p === s && u === r || (t = !0), g.set(p, u)
                    }
                    t && a.ReplaceKeyboardKeyMap(c, g)
                }
        }
    }
    static YfM(i, e)
    {
        for (var [t, n] of this.tCM)
        {
            var a = this.GetCombinationAxisBindingByAxisName(t);
            if (a)
                for (const c of n)
                {
                    var s, r;
                    o = new Map;
                    g = (a.GetPcKeyNameMap(o, c), new Map);
                    let t = !1;
                    for ([s, r] of o)
                    {
                        var p = this.zfM(i, e, r);
                        u = this.zfM(i, e, s);
                        p === r && u === s || (t = !0), g.set(u, p)
                    }
                    t && a.ReplaceKeyboardKeyMap(c, g)
                }
        }
    }
    static RebuildDefaultInputSnapshot()
    {
        this.iCM(), InputSettings_1.InputSettings.ClearCombinationActionMappings(), InputSettings_1.InputSettings.ClearCombinationAxisMappings();
        this.RefreshAllActionKeys();
        this.RefreshAllAxisKeys();
        this.RefreshCombinationActionKeys();
        this.RefreshCombinationAxisKeys();
        this.j_f();
        this.SwitchKeysByBindingType(this.CurrentBindingType)
    }
    static iCM()
    {
        this.qEe?.ResetAllActionBindingStates();
        this.GEe?.ResetAllAxisBindingStates()
    }
    static ResetDefaultInputKey()
    {
        this.RebuildDefaultInputSnapshot(), InputSettings_1.InputSettings.SaveKeyMappings()
    }
    static ClearAllKeys()
    {
        this.qEe?.ClearAllActionKeys();
        this.GEe?.ClearAllAxisKeys();
        this.ClearCombinationActionKeyMap();
        this.mrh()
    }
    static RefreshAllActionKeys()
    {
        for (const i of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig())
        {
            var t = i.ActionName;
            this.I2g.add(t);
            this.Ksh(t, i, i.ExclusiveType)
        }
    }
    static Ksh(t, i, e)
    {
        let n = [];
        n = InputSettingsManager.CheckUseFrenchKeyboard ? i.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetActionPcKeys(i);
        i = i.GamepadKeys;
        i = n.concat(i);
        InputSettingsManager.SetActionKeysByBindingType(t, i, e)
    }
    static RefreshAllAxisKeys()
    {
        for (const i of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig())
        {
            var t = i.AxisName;
            this.$sh(t, i, i.ExclusiveType)
        }
    }
    static $sh(t, i, e)
    {
        let n = new Map;
        n = InputSettingsManager.CheckUseFrenchKeyboard ? i.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetAxisPcKeys(i);
        var a, s, r, o;
        i = i.GamepadKeys;
        g = new Map;
        for ([a, s] of n) g.set(a, s);
        for ([r, o] of i) g.set(r, o);
        InputSettingsManager.SetAxisKeys(t, g, e)
    }
    static ResetActionKeyByName(t, i)
    {
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(t);
        e ? this.Ksh(t, e, i) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 75, "Action按键配置不存在", ["ActionName", t])
    }
    static ResetAxisKeyByName(t, i)
    {
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAxisMappingConfigByAxisName(t);
        e ? this.$sh(t, e, i) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 75, "Axis按键配置不存在", ["AxisName", t])
    }
    static ResetCombinationActionKeyByName(t, i, e)
    {
        var n, a, s, r;
        for ([n, a] of [...this.kEe.get(t) ?? []]) this.RemoveCombinationActionKeyMap(t, n, a, e);
        InputSettingsManager.IsOriginalCombinationActionName(t, i) && ((i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(t)) ? (s = this.Spm.get(1); r = this.Spm.get(2), InputSettingsManager.KXm(i, s, r, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 75, "组合Action按键配置不存在", ["ActionName", t]))
    }
    static GetBindTypeByExclusiveType(t)
    {
        return this.$_f.get(t) ?? 0
    }
    static GetExclusiveTypeByBindingType(t)
    {
        for (var [i, e] of this.$_f)
            if (e === t) return i;
        return 0
    }
    static GetActionBinding(t)
    {
        return this.qEe.GetActionBinding(t)
    }
    static GetActionBindingMap()
    {
        return this.qEe.GetActionBindingMap()
    }
    static GetActionBindingByConfigId(t)
    {
        return this.qEe.GetActionBindingByConfigId(t)
    }
    static CheckGetActionKeyIconPath(t)
    {
        var i = t.GetCurrentPlatformKey();
        if (i)
        {
            var e = i.GetKeyIconPath();
            if (!StringUtils_1.StringUtils.IsEmpty(e)) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "此按键配置了空的图标路径", ["KeyName";
i.GetKeyName()])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "Action找不到对应按键", ["ActionName";
t.GetActionName()], ["KeyName", void 0])
    }
    static GetActionBindingByActionMappingType(t)
    {
        return this.qEe.GetActionBindingByActionMappingType(t)
    }
    static SetActionKeysByBindingType(t, i, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Action按键", ["actionName", t]);
        this.qEe.SetKeys(t, i, e)
    }
    static SetActionKeys(t, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Action按键", ["actionName", t]);
        var e = this.qEe.GetActionBinding(t);
        e ? this.qEe.SetKeys(t, i, e.CurrentBindingType) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "设置Action按键时，找不到对应Action", ["actionName", t])
    }
    static RefreshActionKeys(t, i, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "刷新Action按键", ["actionName", t]);
        this.qEe.RefreshKeysByActionMappings(t, i, e)
    }
    static GetAxisBinding(t)
    {
        return this.GEe.GetAxisBinding(t)
    }
    static GetAxisBindingMap()
    {
        return this.GEe.GetAxisBindingMap()
    }
    static GetAxisBindingByAxisMappingType(t)
    {
        return this.GEe.GetAxisBindingByAxisMappingType(t)
    }
    static CheckGetAxisKeyIconPath(t)
    {
        var i = t.GetCurrentPlatformKey();
        if (i)
        {
            var e = i.GetKeyIconPath();
            if (!StringUtils_1.StringUtils.IsEmpty(e)) return e;
            Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "此按键配置了空的图标路径", ["KeyName", i.KeyName])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "Axis找不到对应按键", ["AxisName";
t.GetAxisName()], ["KeyName", void 0])
    }
    static ContainAxisKeyByType(t, i)
    {
        for (const e of this.GEe.GetAxisBindingByAxisMappingType(t))
            if (e.HasKey(i)) return {
                IsContain: !0,
                ContainAxisBinding: e
            };
        return {
            IsContain: !1,
            ContainAxisBinding: void 0
        }
    }
    static SetAxisKeys(t, i, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "设置Axis按键", ["axisName", t]);
        this.GEe.SetKeys(t, i, e)
    }
    static RefreshAxisKeys(t, i, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "刷新Axis按键", ["axisName", t]);
        this.GEe.RefreshKeys(t, i, e)
    }
    static RefreshCombinationActionKeys()
    {
        this.ClearCombinationActionKeyMap();
        this.kEe.clear();
        this.Ykn();
        this.drh()
    }
    static drh()
    {
        this.Spm.clear();
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationActionConfig();
        if (t)
        {
            this.JvC.clear();
            for (const n of t) this.JvC.add(n.ActionName);
            var i = new Set;
            e = new Set;
            for (const a of t) InputSettingsManager.KXm(a, i, e, a.ExclusiveType);
            this.Spm.set(1, i);
            this.Spm.set(2, e)
        }
    }
    static KXm(t, i, e, n)
    {
        var a, s, r, o;
        g = t.ActionName;
        let p = new Map;
        for ([a, s] of p = InputSettingsManager.CheckUseFrenchKeyboard ? t.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetCombinationActionPcKeys(t)) this.AddCombinationActionKeyMap(g, a, s, n)?.SetKeyboardVersionMap(t.KeyboardVersionMap), i.add(g);
        for ([r, o] of t.GamepadKeys) this.AddCombinationActionKeyMap(g, r, o, n)?.SetGamepadVersionMap(t.GamepadVersionMap), e.add(g)
    }
    static SetCombinationActionKeyboardKeys(t, i, e)
    {
        var n = this.GetCombinationActionBindingByActionName(t);
        if (n)
        {
            var a, s, r, o;
            g = new Map;
            n.GetPcKeyNameMap(g, e);
            for ([a, s] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, a, s, e);
            for ([r, o] of i) InputSettingsManager.AddCombinationActionKeyMap(t, r, o, e);
            return n
        }
    }
    static SetOrAddCombinationActionKeyboardKeys(t, i, e)
    {
        var n, a;
        s = this.GetCombinationActionBindingByActionName(t);
        if (s)
        {
            var r, o;
            g = new Map;
            s.GetPcKeyNameMap(g, e);
            for ([r, o] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, r, o, e)
        }
        for ([n, a] of i) InputSettingsManager.AddCombinationActionKeyMap(t, n, a, e);
        return s
    }
    static SetCombinationActionGamepadKeys(t, i, e)
    {
        var n = this.GetCombinationActionBindingByActionName(t);
        if (n)
        {
            var a, s;
            r = new Map;
            n.GetGamepadKeyNameMapByBindingType(r, e);
            for ([a, s] of r) InputSettingsManager.RemoveCombinationActionKeyMap(t, a, s, e);
            if (0 < i.size)
                for (var [o, g] of i) InputSettingsManager.AddCombinationActionKeyMap(t, o, g, e);
            else InputSettingsManager.AddCombinationActionKeyMapEmptyData(t, e);
            return n
        }
    }
    static SetOrAddCombinationActionGamepadKeys(t, i, e)
    {
        var n, a;
        s = this.GetCombinationActionBindingByActionName(t);
        if (s)
        {
            var r, o;
            g = new Map;
            s.GetGamepadKeyNameMapByBindingType(g, e);
            for ([r, o] of g) InputSettingsManager.RemoveCombinationActionKeyMap(t, r, o, e)
        }
        for ([n, a] of i) InputSettingsManager.AddCombinationActionKeyMap(t, n, a, e);
        return s
    }
    static ConvertInputActionSort()
    {
        var t = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInputActionSort, !1);
        if (!t && this.qEe)
        {
            for (const i of (this.qEe?.GetActionBindingMap()).values()) i.ConvertSort();
            InputSettings_1.InputSettings.SaveKeyMappings(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInputActionSort, !0)
        }
    }
    static psh()
    {
        LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInput, !1) || (this.Msh(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsConvertInput, !0))
    }
    static vsh()
    {
        LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsSavedKeyMappings, !1) || (InputSettings_1.InputSettings.SaveKeyMappings(), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsSavedKeyMappings, !0))
    }
    static Msh()
    {
        var t;
        i = this.GetActionBinding(InputMappingsDefine_1.actionMappings.幻象2);
        i && i.HasKey("Gamepad_LeftTrigger") && (t = this.GetCombinationActionBindingByActionName(InputMappingsDefine_1.actionMappings.幻象2)) && t.HasKey("Gamepad_LeftShoulder", "Gamepad_FaceButton_Left", 0) && (i.RemoveKeys(["Gamepad_LeftTrigger"], 0), (t = this.GetActionBinding(InputMappingsDefine_1.actionMappings.瞄准)) && !t.HasKey("Gamepad_LeftTrigger") && t.AddKeys(["Gamepad_LeftTrigger"], 0); i = this.GetCombinationActionBindingByActionName(InputMappingsDefine_1.actionMappings.瞄准)) && (t = new Map; i.GetGamepadKeyNameMapByBindingType(t, 0), "Gamepad_FaceButton_Left" === t.get("Gamepad_LeftShoulder")) && i.RemoveKey("Gamepad_LeftShoulder", 0)
    }
    static ClearCombinationActionKeyMap()
    {
        this.NEe?.Clear();
        this.kEe.clear(), InputSettings_1.InputSettings.ClearCombinationActionMappings();
        this.Ykn()
    }
    static ReplaceCombinationActionDeviceKeyMap(t, i, e, n)
    {
        var a = this.TryGetCombinationActionBinding(t);
        a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "整体替换组合Action按键", ["ActionName", t], ["InputControllerType", i], ["bindingType", e], ["keyMap", n]); 2 === i ? a.ReplaceGamepadKeyMap(e, n) : a.ReplaceKeyboardKeyMap(e, n); this.Ykn())
    }
    static ReplaceCombinationAxisDeviceKeyMap(t, i, e, n)
    {
        var a = this.GetCombinationAxisBindingByAxisName(t);
        a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "整体替换组合Axis按键", ["AxisName", t], ["InputControllerType", i], ["bindingType", e], ["keyMap", n]); 2 === i ? a.ReplaceGamepadKeyMap(e, n) : a.ReplaceKeyboardKeyMap(e, n))
    }
    static RebuildCurrentCombinationRuntimeMappings()
    {
        var t = this.rCM();
        i = this.oCM();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "组合键运行时按键映射重建完成", ["BindingType";
this.CurrentBindingType], ["CombinationActionKeyPairCount", t], ["CombinationAxisKeyPairCount", i])
    }
    static rCM()
    {
        InputSettings_1.InputSettings.ClearCombinationActionMappings();
        this.NEe.ClearKeyNameIndex();
        this.kEe.clear();
        let t = 0;
        for (const r of this.NEe.GetCombinationActionBindingMap().values())
        {
            var i = r.GetActionName();
            if (i)
            {
                var e, n;
                a = new Map;
                s = (r.GetKeyMapByBindingType(a; this.CurrentBindingType), []);
                for ([e, n] of a) this.NEe.AddKeyNameIndex(r, e, n), InputSettings_1.InputSettings.NewInputCombinationActionKey(i, e, n), s.push([e, n]);
                0 < s.length && this.kEe.set(i, s), t += s.length
            }
        }
        return this.Ykn(), t
    }
    static oCM()
    {
        InputSettings_1.InputSettings.ClearCombinationAxisMappings();
        this.OEe.ClearKeyNameIndex();
        let t = 0;
        for (const r of this.OEe.GetCombinationAxisBindingMap().values())
        {
            var i = r.GetAxisName();
            if (i)
            {
                var e, n;
                a = new Map;
                r.GetKeyMap(a; this.CurrentBindingType);
                for ([e, n] of a)
                {
                    var s = r.GetSourceAxisValueByBindingType(e; this.CurrentBindingType);
                    void 0 !== s && Number.isFinite(s) ? (this.OEe.AddKeyNameIndex(r, e, n), InputSettings_1.InputSettings.NewInputCombinationAxisKey(i, n, e, s), t++) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "重建组合Axis运行时映射时，副键找不到有效的轴输入值", ["AxisName", i], ["secondaryKeyName", e], ["bindingType";
this.CurrentBindingType])
                }
            }
        }
        return t
    }
    static AddCombinationActionKeyMap(t, i, e, n)
    {
        var a = this.FEe(t, i, e, n);
        n = this.kEe.get(t);
        s = [i, e];
        if (n)
        {
            for (var [r, o] of n)
                if (r === i && o === e) return a;
            n.push(s)
        }
        else this.kEe.set(t, [s]);
        return this.Ykn(), a
    }
    static AddCombinationActionKeyMapEmptyData(t, i)
    {
        var e = this.TryGetCombinationActionBinding(t);
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键空数据", ["ActionName", t], ["bindingType", i]), e.AddKeyEmptyData(i); this.Ykn())
    }
    static FEe(t, i, e, n)
    {
        t = this.TryGetCombinationActionBinding(t);
        if (t) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键", ["ActionName";
t.GetActionName()], ["mainKeyName", i], ["secondaryKeyName", e], ["bindingType", n]);
        this.NEe?.AddKey(t, i, e, n), InputSettings_1.InputSettings.NewInputCombinationActionKey(t.GetActionName(), i, e), t
    }
    static TryGetCombinationActionBinding(t)
    {
        let i = this.GetCombinationActionBindingByActionName(t);
        var e, n;
        return i || (e = this.JvC.has(t); n = this.I2g.has(t), (i = this.NEe.NewCombinationActionBinding(t, 0, e || !n)).InitializeBindingType(InputSettingsManager.CurrentBindingType)), i
    }
    static RemoveCombinationActionKeyMap(t, i, e, n)
    {
        this.VEe(t, i, e, n);
        var a = this.kEe.get(t);
        if (a)
        {
            var s = [];
            for (let t = 0; t < a.length; t++)
            {
                var r = a[t];
                r[0] === i && r[1] === e && s.push(t)
            }
            for (const o of s) a.splice(o, 1);
            a.length <= 0 && this.kEe.delete(t)
        }
        else this.kEe.delete(t);
        this.Ykn()
    }
    static VEe(t, i, e, n)
    {
        t = this.GetCombinationActionBindingByActionName(t);
        t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "删除组合键按键", ["ActionName";
t.GetActionName()], ["RemoveMainKey", i], ["RemoveSecondaryKeyName", e], ["bindingType", n]); this.NEe?.RemoveKey(t, i, e, n), InputSettings_1.InputSettings.RemoveCombinationActionMapping(t.GetActionName(), i, e))
    }
    static AddCombinationAxisKeyMap(t, i, e, n)
    {
        return this.W_f(t, i, e, n)
    }
    static W_f(t, i, e, n)
    {
        var a = this.GetCombinationAxisBindingByAxisName(t);
        if (a)
        {
            var s = a.GetSourceAxisValueByBindingType(i, n);
            if (void 0 !== s && Number.isFinite(s)) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "添加组合键按键", ["AxisName", t], ["mainKeyName", e], ["secondaryKeyName", i]);
            this.OEe?.AddKeyMap(a, i, e, n), InputSettings_1.InputSettings.NewInputCombinationAxisKey(t, e, i, s), a;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "添加组合Axis按键时，副键找不到有效的轴输入值", ["AxisName", t], ["secondaryKeyName", i], ["bindingType", n])
        }
    }
    static RemoveCombinationAxisKeyMap(t, i, e, n)
    {
        this.Q_f(t, i, e, n)
    }
    static Q_f(t, i, e, n)
    {
        var a = this.GetCombinationAxisBindingByAxisName(t);
        a && (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "删除组合键按键", ["AxisName", t], ["RemoveMainKey", e], ["RemoveSecondaryKeyName", i]); this.OEe?.RemoveKeyMap(a, i, e, n), InputSettings_1.InputSettings.RemoveCombinationAxisMapping(t, e, i))
    }
    static K_f(t, i)
    {
        var e, n;
        a = t.GetActionName();
        a = ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(a);
        a && (e = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType), 1 !== i.InputControllerType && 0 !== i.InputControllerType || (n = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetActionPcKeys(a); 0 === e ? t.SetKeyboardKeysWithoutOriginal(n) : t.SetKeyboardKeys(n, e)), 2 !== i.InputControllerType && 0 !== i.InputControllerType || (0 === e ? t.SetGamepadKeysWithoutOriginal(a.GamepadKeys) : t.SetGamepadKeys(a.GamepadKeys, e)))
    }
    static X_f(t, i)
    {
        var e, n;
        a = t.GetAxisName();
        a = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAxisMappingConfigByAxisName(a);
        a && (e = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType), 1 !== i.InputControllerType && 0 !== i.InputControllerType || (n = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetAxisPcKeys(a); 0 === e ? t.SetKeyboardKeysWithoutOriginal(n) : t.SetKeyboardKeys(n, e)), 2 !== i.InputControllerType && 0 !== i.InputControllerType || (0 === e ? t.SetGamepadKeysWithoutOriginal(a.GamepadKeys) : t.SetGamepadKeys(a.GamepadKeys, e)))
    }
    static Y_f(t, i, e, n)
    {
        n ? t.ReplaceGamepadKeyMap(i, e) : t.ReplaceKeyboardKeyMap(i, e);
        this.Ykn()
    }
    static z_f(t, i)
    {
        var e = t.GetActionName();
        n = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(e);
        if (n)
        {
            const s = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType);
            if (1 === i.InputControllerType || 0 === i.InputControllerType)
            {
                var a = LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(this.CurrentDeviceLang).GetCombinationActionPcKeys(n);
                if (0 === s)
                    for (const s of InputBindingDefine_1.inputBindingTypesArray) 0 !== s && InputSettingsManager.Y_f(t, s, a, !1);
                else InputSettingsManager.Y_f(t, s, a, !1)
            }
            if (2 === i.InputControllerType || 0 === i.InputControllerType)
            {
                const i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationActionConfigByActionName(e);
                if (0 === s)
                    for (const s of InputBindingDefine_1.inputBindingTypesArray) 0 !== s && InputSettingsManager.Y_f(t, s, i.GamepadKeys, !0);
                else InputSettingsManager.Y_f(t, s, i.GamepadKeys, !0)
            }
        }
    }
    static J_f(t, i, e, n)
    {
        n ? t.ReplaceGamepadKeyMap(i, e) : t.ReplaceKeyboardKeyMap(i, e)
    }
    static Z_f(t, i)
    {
        var e = t.GetAxisName();
        n = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationAxisConfigByAxisName(e);
        if (n)
        {
            const a = InputSettingsManager.GetBindTypeByExclusiveType(i.ExclusiveType);
            if (1 === i.InputControllerType || 0 === i.InputControllerType)
                if (0 === a)
                    for (const a of InputBindingDefine_1.inputBindingTypesArray) 0 !== a && InputSettingsManager.J_f(t, a, n.PcKeyMap, !1);
                else InputSettingsManager.J_f(t, a, n.PcKeyMap, !1);
            if (2 === i.InputControllerType || 0 === i.InputControllerType)
            {
                const i = ConfigManager_1.ConfigManager.InputSettingsConfig.GetCombinationAxisConfigByAxisName(e);
                if (0 === a)
                    for (const a of InputBindingDefine_1.inputBindingTypesArray) 0 !== a && InputSettingsManager.J_f(t, a, i.GamepadKeyMap, !0);
                else InputSettingsManager.J_f(t, a, i.GamepadKeyMap, !0)
            }
        }
    }
    static ZvC(t, i, e)
    {
        let n = t.get(i);
        n || (n = new Set, t.set(i, n)), n.add(e)
    }
    static eyC(t)
    {
        let i = this.tyC.get(t.ExclusiveType);
        i || (i = new Map; this.tyC.set(t.ExclusiveType, i)), 0 !== t.InputControllerType ? this.ZvC(i, t.InputControllerType, t.ActionOrAxisName) : (this.ZvC(i, 1, t.ActionOrAxisName); this.ZvC(i, 2, t.ActionOrAxisName))
    }
    static j_f()
    {
        this.tyC.clear();
        for (const e of KeySettingAll_1.configKeySettingAll.GetConfigList())
        {
            var t;
            i = e.ActionOrAxisName;
            StringUtils_1.StringUtils.IsBlank(i) || (1 === e.ActionOrAxis ? ((t = InputSettingsManager.GetCombinationActionBindingByActionName(i)) && InputSettingsManager.z_f(t, e), (t = InputSettingsManager.GetActionBinding(i)) && InputSettingsManager.K_f(t, e); this.eyC(e)) : ((t = InputSettingsManager.GetCombinationAxisBindingByAxisName(i)) && InputSettingsManager.Z_f(t, e), (i = InputSettingsManager.GetAxisBinding(i)) && InputSettingsManager.X_f(i, e)))
        }
    }
    static GetCombinationActionBindingByKeyName(t, i)
    {
        return this.NEe.GetCombinationActionBindingByKeyName(t, i)
    }
    static GetCombinationActionBindingByActionName(t)
    {
        return this.NEe.GetCombinationActionBindingByActionName(t)
    }
    static GetCombinationActionBindingMap()
    {
        return this.NEe.GetCombinationActionBindingMap()
    }
    static IsCombinationActionMainKey(t)
    {
        return this.NEe.IsMainKey(t)
    }
    static IsCombinationAction(t, i)
    {
        var e = this.GetCombinationActionBindingByKeyName(t, i);
        n = ModelManager_1.ModelManager.InputModel.GetCurrentInputData()?.KeyBindingType ?? 0;
        if (e && !(e.size <= 0))
            for (var [, a] of e)
                if (a.HasKey(t, i, n)) return !0;
        return !1
    }
    static RefreshCombinationAxisKeys()
    {
        this.mrh();
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationAxisConfig();
        if (t)
            for (const i of t) this.OEe?.NewCombinationAxisBinding(i)
    }
    static mrh()
    {
        this.OEe?.Clear(), InputSettings_1.InputSettings.ClearCombinationAxisMappings()
    }
    static GetCombinationAxisBindingByKeyName(t, i)
    {
        return this.OEe.GetCombinationAxisBindingByKeyName(t, i)
    }
    static GetCombinationAxisBindingMapByMainKeyName(t)
    {
        return this.OEe.GetCombinationAxisBindingMapByMainKeyName(t)
    }
    static GetCombinationAxisBindingByAxisName(t)
    {
        return this.OEe.GetCombinationAxisBindingByAxisName(t)
    }
    static GetCombinationAxisBindingMap()
    {
        return this.OEe.GetCombinationAxisBindingMap()
    }
    static IsCombinationAxisMainKey(t)
    {
        return this.OEe.IsMainKey(t)
    }
    static IsCombinationAxis(t, i)
    {
        t = this.GetCombinationAxisBindingByKeyName(t, i);
        return !(!t || t.length <= 0)
    }
    static GetActionKeyDisplayData(t, i)
    {
        var e = Global_1.Global.CharacterController.GetCurrentPlatformCustomActionKeyNameList(i);
        if (e) return t.RefreshInput(i, e), !0;
        e = InputSettingsManager.GetCombinationActionBindingByActionName(i);
        if (e)
        {
            var n = new Map;
            if (e.GetCurrentPlatformKeyNameMap(n), n && 0 < n.size) return t.RefreshCombinationInput(i, n), !0
        }
        e = InputSettingsManager.GetActionBinding(i);
        if (e)
        {
            n = [];
            if (e.GetCurrentPlatformKeyNameList(n); 1 === n.length && "Gamepad_Invalid" === n[0]) return !1;
            if (0 < n.length) return t.RefreshInput(i, n), !0
        }
        return !1
    }
    static GetAxisKeyDisplayData(t, i)
    {
        var e = InputSettingsManager.GetCombinationAxisBindingByAxisName(i);
        if (e)
        {
            var n = new Map;
            if (e.GetCurrentPlatformKeyNameMap(n), n && 0 < n.size) return t.RefreshCombinationInput(i, n), !0
        }
        e = InputSettingsManager.GetAxisBinding(i);
        if (e)
        {
            n = [];
            if (e.GetCurrentPlatformKeyNameList(n), 0 < n.length) return t.RefreshInput(i, n), !0
        }
        return !1
    }
    static SwitchKeysByBindingType(t)
    {
        InputSettingsManager.CurrentBindingType = t, ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(2), InputSettingsManager.ogg.Start();
        this.NEe.SwitchKeysByBindingType(t), InputSettingsManager.ogg.Stop(), InputSettingsManager.ngg.Start();
        this.OEe.SwitchKeysByBindingType(t), InputSettingsManager.ngg.Stop(), InputSettingsManager.igg.Start();
        this.qEe.SwitchKeysByBindingType(t), InputSettingsManager.igg.Stop(), InputSettingsManager.rgg.Start();
        this.GEe.SwitchKeysByBindingType(t), InputSettingsManager.rgg.Stop();
        this.RebuildCurrentCombinationRuntimeMappings(), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(2)
    }
    static IsOriginalCombinationActionName(t, i)
    {
        i = this.Spm.get(i);
        return !!i && i.has(t)
    }
    static IsNotInSettingsCombinationAction(t, i, e)
    {
        return !(!this.IsOriginalCombinationActionName(t, e) || (i = (i = this.tyC.get(i)) && i.get(e)) && i.has(t))
    }
    static Ykn()
    {
        this.Jkn = !0;
        this.zkn()
    }
    static zkn()
    {
        this.Zkn() || (this.eFn = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.$kn() && this.Xkn()
        }, CHECK_COMBINATIONACTIONKEYMAP_SAVE_INTERVAL))
    }
    static Xkn()
    {
        void 0 !== this.eFn && (TimerSystem_1.GameplayTimerSystem.Remove(this.eFn); this.eFn = void 0)
    }
    static Zkn()
    {
        return void 0 !== this.eFn
    }
    static $kn()
    {
        return !(!this.Jkn || (LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.CombineAction; this.kEe); this.Jkn = !1))
    }
    static nCM(t, i, e)
    {
        let n = t.get(i);
        n || (n = new Set, t.set(i, n)), n.add(e)
    }
    static MarkAppliedKeyboardActionOverride(t, i)
    {
        this.nCM(this.JfM, t, i)
    }
    static MarkAppliedKeyboardAxisOverride(t, i)
    {
        this.nCM(this.ZfM, t, i)
    }
    static MarkAppliedKeyboardCombinationActionOverride(t, i)
    {
        this.nCM(this.eCM, t, i)
    }
    static MarkAppliedKeyboardCombinationAxisOverride(t, i)
    {
        this.nCM(this.tCM, t, i)
    }
    static ClearAppliedServerOverrides()
    {
        this.JfM.clear();
        this.ZfM.clear();
        this.eCM.clear();
        this.tCM.clear()
    }
}
exports.InputSettingsManager = InputSettingsManager, (_a = InputSettingsManager).qEe = void 0;
InputSettingsManager.GEe = void 0;
InputSettingsManager.NEe = void 0;
InputSettingsManager.OEe = void 0;
InputSettingsManager.kEe = new Map;
InputSettingsManager.Jkn = void 0;
InputSettingsManager.eFn = void 0;
InputSettingsManager.Spm = new Map;
InputSettingsManager.fZa = new Map;
InputSettingsManager.pZa = new Map, InputSettingsManager.$_f = new Map([[0, 0], [2, 1]]);
InputSettingsManager.frh = "";
InputSettingsManager.CurrentDeviceLang = "Default";
InputSettingsManager.CurrentBindingType = 0;
InputSettingsManager.igg = Stats_1.Stat.Create("InputSettingsManager.ActionSwitchKeys");
InputSettingsManager.rgg = Stats_1.Stat.Create("InputSettingsManager.AxisSwitchKeys");
InputSettingsManager.ogg = Stats_1.Stat.Create("InputSettingsManager.CombinationActionSwitchKeys");
InputSettingsManager.ngg = Stats_1.Stat.Create("InputSettingsManager.CombinationAxisSwitchKeys");
InputSettingsManager.I2g = new Set;
InputSettingsManager.JvC = new Set;
InputSettingsManager.tyC = new Map;
InputSettingsManager.vZa = () =>
{
    var t = InputSettings_1.InputSettings.GetKeyboardPrimaryLangId();
    _a.CurrentDeviceLang = t, _a.ChangeActionAndAxisPcKeys(t)
};
InputSettingsManager.JfM = new Map;
InputSettingsManager.ZfM = new Map;
InputSettingsManager.eCM = new Map;
InputSettingsManager.tCM = new Map;
//# sourceMappingURL=InputSettingsManager.js.map
