"use strict";
var __decorate = this && this.__decorate || function (t, i, e, n)
{
    var s;
    a = arguments.length;
    o = a < 3 ? i : null === n ? n = Object.getOwnPropertyDescriptor(i, e) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, n);
    else
        for (var r = t.length - 1; 0 <= r; r--)(s = t[r]) && (o = (a < 3 ? s(o) : 3 < a ? s(i, e, o) : s(i, e)) || o);
    return 3 < a && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputSettings = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
Macro_1 = require("../../Core/Preprocessor/Macro");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../GameSettings/GameSettingsManager");
ConfigManager_1 = require("../Manager/ConfigManager");
InputBindingDefine_1 = require("./Binding/InputBindingDefine");
InputActionKey_1 = require("./Key/InputActionKey");
InputAxisKey_1 = require("./Key/InputAxisKey");
InputCombinationActionKey_1 = require("./Key/InputCombinationActionKey");
InputCombinationAxisKey_1 = require("./Key/InputCombinationAxisKey");
InputKey_1 = require("./Key/InputKey");
LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
class InputSettings
{
    static Xfg(t, i, e, n, s, a)
    {
        let o = this.Yfg.pop();
        return o ? InputActionKey_1.InputActionKey.Refresh(o, t, i, e, n, s, a) : o = InputActionKey_1.InputActionKey.New(t, i, e, n, s, a), o
    }
    static zfg(t)
    {
        this.Yfg.push(t)
    }
    static Jfg(t, i, e)
    {
        let n = this.Zfg.pop();
        return n ? InputAxisKey_1.InputAxisKey.Refresh(n, t, i, e) : n = InputAxisKey_1.InputAxisKey.New(t, i, e), n
    }
    static egg(t)
    {
        this.Zfg.push(t)
    }
    static Initialize()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "初始化InputSettings"), LanguageKeyTransUtils_1.LanguageKeyTransUtils.Initialize();
        this.CEe = UE.InputSettings.GetInputSettings();
        this.Refresh()
    }
    static Clear()
    {
        this.CEe = void 0;
        this.vEe = void 0;
        this.MEe = void 0;
        this.EEe = void 0;
        this.SEe.clear();
        this.yEe.clear();
        this.LEe.clear();
        this.REe.clear();
        this.IEe()
    }
    static KeE()
    {
        this.QeE(GameSettingsDefine_1.EFunction.GamepadLeftStickDeadZone);
        this.QeE(GameSettingsDefine_1.EFunction.GamepadRightStickDeadZone);
        this.QeE(GameSettingsDefine_1.EFunction.GamepadLeftTriggerDeadZone);
        this.QeE(GameSettingsDefine_1.EFunction.GamepadRightTriggerDeadZone)
    }
    static QeE(t)
    {
        GameSettingsManager_1.GameSettingsManager.IsValid(t, !1) && GameSettingsManager_1.GameSettingsManager.ReApply(t, 0, !1)
    }
    static Refresh()
    {
        this.tra();
        this.ira();
        this.rra();
        this.RefreshDebugKey()
    }
    static tra()
    {
        var e = this.GetActionNames();
        for (let t = 0; t < e.Num(); t++)
        {
            var n = e.Get(t);
            s = (this.MEe = (0, puerts_1.$ref)(void 0); this.CEe.GetActionMappingByName(n; this.MEe), (0, puerts_1.$unref)(this.MEe));
            n = n.toString();
            if (Info_1.Info.IsPlayInEditor)
                if (!ConfigManager_1.ConfigManager.InputSettingsConfig.GetActionMappingConfigByActionName(n))
                {
                    this.CEe.RemoveActionMappings(s);
                    continue
                } let i = this.SEe.get(n);
            i || (i = new Map; this.SEe.set(n, i));
            for (let t = 0; t < s.Num(); t++)
            {
                var a;
                o = s.Get(t);
                r = o.Key.KeyName.toString();
                this.TEe(r);
                for (const p of InputBindingDefine_1.inputBindingTypesArray)
                {
                    let t = i.get(p);
                    t || (t = new Map, i.set(p, t)), t.get(r)?.IsEqual(o) || (a = InputActionKey_1.InputActionKey.NewByInputActionKeyMapping(o), t.set(r, a))
                }
            }
            s.Empty()
        }
    }
    static ira()
    {
        var e = this.GetAxisNames();
        for (let t = 0; t < e.Num(); t++)
        {
            var n = e.Get(t);
            s = (this.CEe.GetAxisMappingByName(n; this.EEe), (0, puerts_1.$unref)(this.EEe));
            n = n.toString();
            if (Info_1.Info.IsPlayInEditor)
                if (!ConfigManager_1.ConfigManager.InputSettingsConfig.GetAxisMappingConfigByAxisName(n))
                {
                    this.CEe.RemoveAxisMappings(s);
                    continue
                } let i = this.yEe.get(n);
            i || (i = new Map; this.yEe.set(n, i));
            for (let t = 0; t < s.Num(); t++)
            {
                var a;
                o = s.Get(t);
                r = o.Key.KeyName.toString();
                this.TEe(r);
                for (const p of InputBindingDefine_1.inputBindingTypesArray)
                {
                    let t = i.get(p);
                    t || (t = new Map, i.set(p, t)), t.get(r)?.IsEqual(o) || (a = InputAxisKey_1.InputAxisKey.NewByInputAxisKeyMapping(o), t.set(r, a))
                }
            }
            s.Empty()
        }
    }
    static RemoveCombinationActionMapping(t, e, n)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "删除组合Action按键映射", ["actionName", t], ["mainKeyName", e], ["secondaryKeyName", n]);
        t = this.LEe.get(t);
        if (t)
        {
            var s = t.get(e);
            if (s)
            {
                let i = -1;
                for (let t = 0; t < s.length; t++)
                    if (s[t].GetSecondaryKey()?.GetKeyName() === n)
                    {
                        i = t;
                        break
                    } 0 <= i && s?.splice(i, 1), s.length <= 0 && t.delete(e)
            }
        }
    }
    static NewInputCombinationActionKey(t, i, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "添加组合Action按键映射", ["actionName", t], ["mainKeyName", i], ["secondaryKeyName", e]);
        this.TEe(i);
        this.TEe(e);
        e = InputCombinationActionKey_1.InputCombinationActionKey.New(t, i, e);
        let n = this.LEe.get(t);
        if (n)
        {
            let t = n.get(i);
            t ? t.push(e) : (t = [e], n.set(i, t))
        }
        else(n = new Map).set(i, [e]);
        this.LEe.set(t, n)
    }
    static rra()
    {
        this.REe.clear();
        for (const p of ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationAxisConfig())
        {
            var t, i, e, n;
            s = p.AxisName;
            a = p.SecondaryKeyScaleMap;
            for ([t, i] of p.PcKeyMap)
            {
                var o = a.get(t);
                this.DEe(s, i, t, o)
            }
            for ([e, n] of p.GamepadKeyMap)
            {
                var r = a.get(e);
                this.DEe(s, n, e, r)
            }
        }
    }
    static ClearCombinationActionMappings()
    {
        this.LEe.clear()
    }
    static ClearCombinationAxisMappings()
    {
        this.REe.clear()
    }
    static RefreshDebugKey()
    {
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("Turn", -2.5, "Left").ToUeInputAxisKeyMapping());
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("Turn", 2.5, "Right").ToUeInputAxisKeyMapping());
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("LookUp", -1.45, "Up").ToUeInputAxisKeyMapping());
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("LookUp", 1.45, "Down").ToUeInputAxisKeyMapping());
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("Zoom", 1, "Comma").ToUeInputAxisKeyMapping());
        this.CEe.AddAxisMapping(InputAxisKey_1.InputAxisKey.New("Zoom", -1, "Period").ToUeInputAxisKeyMapping())
    }
    static RemoveCombinationAxisMapping(t, e, n)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "删除组合Axis按键映射", ["axisName", t], ["mainKeyName", e], ["secondaryKeyName", n]);
        t = this.REe.get(t);
        if (t)
        {
            var s = t.get(e);
            if (s)
            {
                let i = -1;
                for (let t = 0; t < s.length; t++)
                    if (s[t].GetSecondaryKey()?.GetKeyName() === n)
                    {
                        i = t;
                        break
                    } 0 <= i && s?.splice(i, 1), s.length <= 0 && t.delete(e)
            }
        }
    }
    static NewInputCombinationAxisKey(t, i, e, n)
    {
        this.DEe(t, i, e, n)
    }
    static DEe(t, i, e, n)
    {
        this.TEe(i);
        this.TEe(e);
        let s = this.REe.get(t);
        a = (s || (s = new Map; this.REe.set(t, s)), s.get(i));
        a || (a = [], s.set(i, a));
        t = InputCombinationAxisKey_1.InputCombinationAxisKey.New(t, i, e, n);
        a.push(t)
    }
    static SaveKeyMappings()
    {
        this.CEe?.SaveKeyMappingsNotSort()
    }
    static TEe(t)
    {
        this.UEe.has(t) || this.AEe(t)
    }
    static AEe(t)
    {
        var i = new InputKey_1.InputKey(t);
        this.UEe.set(t, i)
    }
    static IEe()
    {
        this.UEe.clear()
    }
    static GetKey(t)
    {
        return this.UEe.get(t)
    }
    static GetUeKey(t)
    {
        return this.GetKey(t)?.ToUeKey()
    }
    static GetInputAnalogKeyState(t)
    {
        return this.GetKey(t)?.GetInputAnalogKeyState()
    }
    static IsInputKeyDown(t)
    {
        t = this.GetKey(t);
        return !!t && t.IsInputKeyDown()
    }
    static IsKeyboardKey(t)
    {
        var i = this.GetKey(t);
        return i ? i.IsKeyboardKey : (i = new UE.Key(new UE.FName(t)), UE.KismetInputLibrary.Key_IsKeyboardKey(i))
    }
    static IsGamepadKey(t)
    {
        var i = this.GetKey(t);
        return i ? i.IsGamepadKey : (i = new UE.Key(new UE.FName(t)), UE.KismetInputLibrary.Key_IsGamepadKey(i))
    }
    static IsMouseButton(t)
    {
        var i = this.GetKey(t);
        return i ? i.IsMouseButton : (i = new UE.Key(new UE.FName(t)), UE.KismetInputLibrary.Key_IsMouseButton(i))
    }
    static IsValidKey(t)
    {
        return "Keyboard_Invalid" !== t && "Gamepad_Invalid" !== t && "GenericUSBController_ButtonInvalid" !== t
    }
    static GetKeyIconPath(t)
    {
        t = this.GetKey(t);
        if (t) return t.GetKeyIconPath()
    }
    static SetActionMappingApplyInputSettings(t, i, e, n, s)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "设置Action按键映射", ["actionName", t], ["keys", i]);
        this.BWf(t, e, n);
        this.tgg(t, i, e, s)
    }
    static SetActionMapping(t, i, e, n)
    {
        if (this.CEe?.IsValid())
        {
            if (e !== n)
            {
                e = this.GetInputActionKeyMapByBindingType(t, e);
                if (e && 0 < e.size)
                {
                    var s = UE.NewArray(UE.InputActionKeyMapping);
                    for (const a of e.values()) s.Add(a.ToUeInputActionKeyMapping());
                    this.CEe.RemoveActionMappings(s)
                }
            }
            InputSettings.SetActionMappingApplyInputSettings(t, i, n, !0, !0);
            this.KeE()
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "设置Action按键映射时，InputSetting不可用", ["actionName", t])
    }
    static AddActionMapping(t, i, e, n)
    {
        this.CEe?.IsValid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "添加Action按键映射", ["actionName", t], ["key", i]); this.xEe(t, i, e, n)) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "添加Action按键映射时，InputSetting不可用", ["actionName", t])
    }
    static tgg(t, i, e, n)
    {
        if (0 < i.length)
            if (n)
            {
                var s = UE.NewArray(UE.InputActionKeyMapping);
                for (const o of i)
                {
                    var a = this.xEe(t, o, e, !1);
                    s.Add(a.ToUeInputActionKeyMapping())
                }
                this.CEe.AddActionMappings(s);
                this.KeE()
            }
        else
            for (const r of i) this.xEe(t, r, e, !1)
    }
    static xEe(t, i, e, n)
    {
        this.TEe(i);
        let s = this.GetInputActionKeyMap(t);
        a = (s || (s = new Map; this.SEe.set(t, s)), s.get(e));
        a || (a = new Map, s.set(e, a));
        e = InputSettings.Xfg(t, !1, !1, !1, !1, i);
        return n && (this.CEe.AddActionMapping(e.ToUeInputActionKeyMapping()); this.KeE()), a.set(i, e), e
    }
    static RemoveActionMapping(t, i, e, n, s)
    {
        var a;
        this.CEe?.IsValid() ? (e = this.GetInputActionKeyMapByBindingType(t, e)) && ((a = e.get(i)) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "删除Action按键映射", ["actionName", t], ["key", i]); this.wEe(a, e, n, s)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 10, "删除Action按键映射时,找不到对应按键", ["actionName", t], ["key", i])) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "删除Action按键映射时，InputSetting不可用", ["actionName", t])
    }
    static wEe(t, i, e, n)
    {
        var s = t.KeyName;
        e && (this.CEe.RemoveActionMapping(t.ToUeInputActionKeyMapping(), n), n) && this.KeE(), i.delete(s)
    }
    static ClearActionMapping(t)
    {
        this.CEe?.IsValid() ? this.PEe(t) : Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "删除Action所有按键映射时，InputSetting不可用", ["actionName", t])
    }
    static PEe(t)
    {
        t = this.GetInputActionKeyMap(t);
        if (t && 0 < t.size)
        {
            var i = UE.NewArray(UE.InputActionKeyMapping);
            for (const e of t.values())
            {
                for (const n of e.values()) i.Add(n.ToUeInputActionKeyMapping()), InputSettings.zfg(n);
                e.clear()
            }
            this.CEe.RemoveActionMappings(i);
            this.KeE()
        }
    }
    static BWf(t, i, e)
    {
        t = this.GetInputActionKeyMap(t);
        if (t)
        {
            t = t.get(i);
            if (t)
            {
                if (e && 0 < t.size)
                {
                    var n = UE.NewArray(UE.InputActionKeyMapping);
                    for (const s of t.values()) n.Add(s.ToUeInputActionKeyMapping()), InputSettings.zfg(s);
                    this.CEe.RemoveActionMappings(n);
                    this.KeE()
                }
                else
                    for (const a of t.values()) InputSettings.zfg(a);
                t.clear()
            }
        }
    }
    static GetInputActionKeyMap(t)
    {
        return this.SEe.get(t)
    }
    static GetInputActionKeyMapByBindingType(t, i)
    {
        t = this.SEe.get(t);
        if (t) return t.get(i)
    }
    static GetInputActionKey(t, i, e)
    {
        t = this.GetInputActionKeyMap(t);
        if (t)
        {
            t = t.get(e);
            if (t) return t.get(i)
        }
    }
    static GetActionNames()
    {
        return this.CEe.GetActionNames(this.vEe), (0, puerts_1.$unref)(this.vEe)
    }
    static GetActionMappings(t)
    {
        return this.MEe = (0, puerts_1.$ref)(void 0);
        this.CEe.GetActionMappingByName(FNameUtil_1.FNameUtil.GetDynamicFName(t); this.MEe), (0, puerts_1.$unref)(this.MEe)
    }
    static kWf(t, i, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "AddInputSettings设置Axis按键映射", ["actionName", t], ["keys", i]);
        var n = this.GetInputAxisKeyMap(t, e);
        if (n)
            for (const u of n.values()) Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "AddInputSettings删除原先缓存的数据", ["AxisName", t], ["key", u.KeyName]);
        this.BEe(u, n, !1);
        var s, a;
        o = [];
        for ([s, a] of i) o.push(
        {
            KeyName: s,
            Scale: a
        });
        if (0 < o.length)
        {
            var r = UE.NewArray(UE.InputAxisKeyMapping);
            for (const g of o)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "AddInputSettings新增不在当前的数据", ["axisName", t], ["key", g.KeyName]);
                var p = this.bEe(t, g.Scale, g.KeyName, e, !1);
                r.Add(p.ToUeInputAxisKeyMapping())
            }
            this.CEe.AddAxisMappings(r);
            this.KeE()
        }
    }
    static qWf(t, i, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "ApplyInputSettings设置Axis按键映射", ["actionName", t], ["keys", i]);
        var n = this.GetInputAxisKeyMap(t, e);
        if (n)
        {
            var s = [];
            for (const _ of n.values())
            {
                var a = _.KeyName;
                i.has(a) && _.Scale === i.get(a) || s.push(_)
            }
            if (0 < s.length)
            {
                var o = UE.NewArray(UE.InputAxisKeyMapping);
                for (const f of s) o.Add(f.ToUeInputAxisKeyMapping()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "ApplyInputSettings删除不在新数据里的数据", ["AxisName", t], ["key", f.KeyName]);
                this.BEe(f, n, !1);
                this.CEe.RemoveAxisMappings(o);
                this.KeE()
            }
        }
        var r, p;
        u = [];
        for ([r, p] of i)
        {
            var g = this.GetInputAxisKey(t, r, e);
            g && g.Scale === i.get(r) || u.push(
            {
                KeyName: r,
                Scale: p
            })
        }
        if (0 < u.length)
        {
            var h = UE.NewArray(UE.InputAxisKeyMapping);
            for (const I of u)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "ApplyInputSettings新增不在当前的数据", ["axisName", t], ["key", I.KeyName]);
                var c = this.bEe(t, I.Scale, I.KeyName, e, !1);
                h.Add(c.ToUeInputAxisKeyMapping())
            }
            this.CEe.AddAxisMappings(h);
            this.KeE()
        }
    }
    static SetAxisMappingWithoutInputSettings(t, i, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "WithoutInputSettings设置Axis按键映射", ["actionName", t], ["keys", i]);
        var n, s;
        a = this.GetInputAxisKeyMap(t, e);
        if (a)
            for (const o of a.values()) Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "WithoutInputSettings删除原先缓存的数据", ["AxisName", t], ["key", o.KeyName]);
        this.BEe(o, a, !1);
        for ([n, s] of i) Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "WithoutInputSettings新增不在当前的数据", ["axisName", t], ["key", n]);
        this.bEe(t, s, n, e, !1)
    }
    static SetAxisMapping(t, i, e, n)
    {
        if (this.CEe?.IsValid())
        {
            if (e !== n)
            {
                e = this.GetInputAxisKeyMap(t, e);
                if (e && 0 < e.size)
                {
                    var s = UE.NewArray(UE.InputAxisKeyMapping);
                    for (const a of e.values()) s.Add(a.ToUeInputAxisKeyMapping());
                    this.CEe.RemoveAxisMappings(s)
                }
                InputSettings.kWf(t, i, n)
            }
            else InputSettings.qWf(t, i, n);
            this.KeE()
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "设置Axis按键映射时，InputSetting不可用", ["actionName", t])
    }
    static bEe(t, i, e, n, s)
    {
        this.TEe(e);
        let a = this.GetInputAxisKeyMapByBindingType(t);
        o = (a || (a = new Map; this.yEe.set(t, a)), a.get(n));
        o || (o = new Map, a.set(n, o));
        n = InputSettings.Jfg(t, i, e);
        return s && (this.CEe.AddAxisMapping(n.ToUeInputAxisKeyMapping(), !0); this.KeE()), o.set(e, n), n
    }
    static BEe(t, i, e)
    {
        var n = t.KeyName;
        e && (this.CEe.RemoveAxisMapping(t.ToUeInputAxisKeyMapping()); this.KeE()), InputSettings.egg(t), i.delete(n)
    }
    static ClearAxisMapping(t)
    {
        if (this.CEe?.IsValid())
        {
            var i = this.GetInputAxisKeyMapByBindingType(t);
            if (i)
            {
                if (0 < i.size)
                {
                    var e = UE.NewArray(UE.InputAxisKeyMapping);
                    for (const n of i.values())
                    {
                        for (const s of n.values()) e.Add(s.ToUeInputAxisKeyMapping()), InputSettings.egg(s);
                        n.clear()
                    }
                    this.CEe.RemoveAxisMappings(e);
                    this.KeE()
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "删除Axis所有按键映射", ["axisName", t])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "删除Axis所有按键映射时，InputSetting不可用", ["axisName", t])
    }
    static GetInputAxisKeyMapByBindingType(t)
    {
        return this.yEe.get(t)
    }
    static GetInputAxisKeyMap(t, i)
    {
        t = this.yEe.get(t);
        if (t) return t.get(i)
    }
    static GetInputAxisKey(t, i, e)
    {
        t = this.yEe.get(t);
        if (t)
        {
            t = t.get(e);
            if (t) return t.get(i)
        }
    }
    static GetAxisNames()
    {
        return this.CEe.GetAxisNames(this.vEe), (0, puerts_1.$unref)(this.vEe)
    }
    static GetAxisMappings(t)
    {
        return this.EEe = (0, puerts_1.$ref)(void 0);
        this.CEe.GetAxisMappingByName(FNameUtil_1.FNameUtil.GetDynamicFName(t); this.EEe), (0, puerts_1.$unref)(this.EEe)
    }
    static GetCombinationActionKeyMap(t)
    {
        return this.LEe.get(t)
    }
    static GetCombinationActionKey(t, i)
    {
        t = this.LEe.get(t);
        if (t) return t.get(i)
    }
    static GetCombinationAxisKeyMap(t)
    {
        return this.REe.get(t)
    }
    static GetCombinationAxisKey(t, i)
    {
        t = this.REe.get(t);
        if (t) return t.get(i)
    }
    static SetUseMouseForTouch(t)
    {
        this.CEe && (this.CEe.bUseMouseForTouch = t)
    }
    static GetKeyboardPrimaryLangId()
    {
        if (this.CEe)
        {
            var t = this.CEe.GetKeyboardPrimaryLangId().toString();
            if ("French" === t || "Thai" === t) return t
        }
        return "Default"
    }
}
InputSettings.CEe = void 0;
InputSettings.UEe = new Map;
InputSettings.SEe = new Map;
InputSettings.yEe = new Map;
InputSettings.LEe = new Map;
InputSettings.REe = new Map;
InputSettings.vEe = (0, puerts_1.$ref)(void 0);
InputSettings.MEe = (0, puerts_1.$ref)(void 0);
InputSettings.EEe = (0, puerts_1.$ref)(void 0);
InputSettings.Yfg = [];
InputSettings.Zfg = [], __decorate([Macro_1.MethodPruner], InputSettings, "RefreshDebugKey", null);
exports.InputSettings = InputSettings;
//# sourceMappingURL=InputSettings.js.map
