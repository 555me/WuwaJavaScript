"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputSettingsController = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
KeySettingAll_1 = require("../../Core/Define/ConfigQuery/KeySettingAll");
KeySettingById_1 = require("../../Core/Define/ConfigQuery/KeySettingById");
Protocol_1 = require("../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../Core/Framework/ControllerBase");
Net_1 = require("../../Core/Net/Net");
Platform_1 = require("../../Launcher/Platform/Platform");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
GameSettingsUtils_1 = require("../GameSettings/GameSettingsUtils");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
InputBindingDefine_1 = require("./Binding/InputBindingDefine");
InputKeyUtils_1 = require("./InputKeyUtils");
InputSettings_1 = require("./InputSettings");
InputSettingsManager_1 = require("./InputSettingsManager");
AXIS_SCALE_PROTOCOL_FACTOR = 1e3;
COMBINATION_KEY_NAME_COUNT = 2;
class InputSettingsController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(21201, InputSettingsController.zih), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo; this.Wvi), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(21201), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo; this.Wvi), !0
    }
    static InputSettingRequest()
    {
        var t = new Protocol_1.Aki.Protocol.jf_;
        Net_1.Net.Call(29973, Protocol_1.Aki.Protocol.jf_.create(t); this.Jih)
    }
    static N$M()
    {
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1);
        try
        {
            ModelManager_1.ModelManager.LoginModel.IsNewAccount ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "新号没有服务端键位数据，恢复成配置表默认值"), InputSettingsManager_1.InputSettingsManager.ResetDefaultInputKey()) : Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "老号没有服务端键位数据，沿用本地已存按键")
        }
        finally
        {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1)
        }
        InputSettingsManager_1.InputSettingsManager.ClearAppliedServerOverrides(), GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType), InputSettings_1.InputSettings.RefreshDebugKey(), Platform_1.Platform.IsMobilePlatform() || this.InputSettingUpdateRequest()
    }
    static InputSettingUpdateRequest()
    {
        var t = new Protocol_1.Aki.Protocol.$f_;
        t.Zih = this.Ttl(), Net_1.Net.Call(25729, Protocol_1.Aki.Protocol.$f_.create(t); this.erh)
    }
    static V$M(t)
    {
        for (var [e, n] of this.G_f)
            if (n === t) return e
    }
    static H$M(t)
    {
        return t === Protocol_1.Aki.Protocol.ZR_.Proto_Mouse ? 1 : t === Protocol_1.Aki.Protocol.ZR_.uVn ? 2 : void 0
    }
    static j$M(e)
    {
        e = this.$$M(e);
        if (!e) return !1;
        var n = InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang;
        i = e.KeyboardStorageLang ?? n;
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1);
        try
        {
            InputSettingsManager_1.InputSettingsManager.RebuildDefaultInputSnapshot(), InputSettingsManager_1.InputSettingsManager.ClearAppliedServerOverrides();
            var o = this.W$M();
            let t = !1;
            for (const s of e.DeviceSettings) t = this.K$M(s, o) || t;
            var r = InputSettingsManager_1.InputSettingsManager.ConvertAppliedServerKeyboardOverrides(i, n);
            a = (this.aY1(); this.HandleBothActionSyncAllExclusiveKey(); this.Q$M(o), InputSettingsManager_1.InputSettingsManager.RebuildCurrentCombinationRuntimeMappings(), t || r);
            return this.X$M(e.DeviceSettings.length, o, r, a);
            this.Y$M(a), !0
        }
        catch (t)
        {
            return this.z$M(t), !1
        }
        finally
        {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1)
        }
    }
    static W$M()
    {
        return {
            ActionApplied: 0,
            ActionSkipped: 0,
            AxisApplied: 0,
            AxisSkipped: 0,
            CombinationActionApplied: 0,
            CombinationActionSkipped: 0,
            CombinationAxisApplied: 0,
            CombinationAxisSkipped: 0,
            VersionOutdated: 0,
            ExclusivityCleared: 0
        }
    }
    static X$M(t, e, n, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "服务端键位数据应用完成", ["DeviceCount", t], ["ActionApplied", e.ActionApplied], ["ActionSkipped", e.ActionSkipped], ["AxisApplied", e.AxisApplied], ["AxisSkipped", e.AxisSkipped], ["CombinationActionApplied", e.CombinationActionApplied], ["CombinationActionSkipped", e.CombinationActionSkipped], ["CombinationAxisApplied", e.CombinationAxisApplied], ["CombinationAxisSkipped", e.CombinationAxisSkipped], ["VersionOutdated", e.VersionOutdated], ["ExclusivityCleared", e.ExclusivityCleared], ["DeviceLangChanged", n], ["NeedNormalizeUpload", i])
    }
    static Y$M(t)
    {
        InputSettings_1.InputSettings.RefreshDebugKey(), t ? this.InputSettingUpdateRequest() : GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType)
    }
    static z$M(e)
    {
        try
        {
            InputSettingsManager_1.InputSettingsManager.RebuildDefaultInputSnapshot(), InputSettingsManager_1.InputSettingsManager.ClearAppliedServerOverrides(), Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 96, "应用服务端键位数据失败，已把所有键位恢复成配置表默认值", ["error", String(e)])
        }
        catch (t)
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 96, "应用服务端键位数据失败，恢复配置表默认值也失败", ["error", String(e)], ["recoveryError", String(t)])
        }
    }
    static $$M(t)
    {
        var e = [];
        let n = void 0;
        for (const r of t.trh ?? [])
        {
            var i = r.irh;
            o = this.H$M(i);
            void 0 === o ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "服务端键位数据存在未知设备，跳过该设备", ["Device", i]) : (i === Protocol_1.Aki.Protocol.ZR_.Proto_Mouse && (n = r.grh); o = {
                Device: i,
                InputControllerType: o,
                ActionOverrides: this.J$M(r.zR_),
                AxisOverrides: this.Z$M(r.JR_),
                CombinationActionOverrides: this.eWM(r.O1f),
                CombinationAxisOverrides: this.tWM(r.G1f)
            }, Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "已解析服务端键位数据中一个设备的记录", ["Device", i], ["DeviceSubType", r.grh], ["ActionReceived", r.zR_.length], ["ActionKept", o.ActionOverrides.length], ["AxisReceived", r.JR_.length], ["AxisKept", o.AxisOverrides.length], ["CombinationActionReceived", r.O1f.length], ["CombinationActionKept", o.CombinationActionOverrides.length], ["CombinationAxisReceived", r.G1f.length], ["CombinationAxisKept", o.CombinationAxisOverrides.length]), e.push(o))
        }
        return {
            KeyboardStorageLang: n = void 0 !== n && n.length <= 0 ? void 0 : n,
            DeviceSettings: e
        }
    }
    static iWM(t, e, n, i, o)
    {
        let r = t.get(e);
        r || (r = new Map, t.set(e, r)), r.has(n) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "服务端键位数据中同一精确身份重复出现，只保留最后一条原始记录", ["Category", o], ["Name", e], ["bindingType", n]), r.set(n, i)
    }
    static J$M(t)
    {
        var e = [];
        if (t && 0 !== t.length)
        {
            var n, i;
            o = new Map;
            for (const g of t)
            {
                var r = this.V$M(g.q1f);
                void 0 === r ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "Action记录存在未知InputType，跳过该记录", ["ActionName", g.urh]) : this.iWM(o, g.urh, r, g, "Action")
            }
            for ([n, i] of o)
                if (InputSettingsManager_1.InputSettingsManager.GetActionBinding(n))
                    for (var [a, s] of i)
                    {
                        var p = [];
                        for (const _ of s.srh ?? []) p.push(_);
                        e.push(
                        {
                            ActionName: n,
                            BindingType: a,
                            ExclusiveType: InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(a),
                            Version: s.K7n,
                            KeyNameList: p
                        })
                    }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "Action记录存在未知ActionName，跳过该记录", ["ActionName", n])
        }
        return e
    }
    static Z$M(t)
    {
        var e = [];
        if (t && 0 !== t.length)
        {
            var n, i;
            o = new Map;
            for (const u of t)
            {
                var r = this.V$M(u.q1f);
                void 0 === r ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "Axis记录存在未知InputType，跳过该记录", ["AxisName", u.crh]) : this.iWM(o, u.crh, r, u, "Axis")
            }
            for ([n, i] of o)
                if (InputSettingsManager_1.InputSettingsManager.GetAxisBinding(n))
                    for (var [a, s] of i)
                    {
                        var p = new Map;
                        g = s.vL_;
                        for (const l of Object.keys(g))
                        {
                            var _ = g[l];
                            p.set(l, _ / AXIS_SCALE_PROTOCOL_FACTOR)
                        }
                        e.push(
                        {
                            AxisName: n,
                            BindingType: a,
                            ExclusiveType: InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(a),
                            Version: s.K7n,
                            KeyScaleMap: p
                        })
                    }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "Axis记录存在未知AxisName，跳过该记录", ["AxisName", n])
        }
        return e
    }
    static eWM(t)
    {
        var e = [];
        if (t && 0 !== t.length)
        {
            var n, i;
            o = new Map;
            for (const g of t)
            {
                var r = this.V$M(g.q1f);
                void 0 === r ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合Action记录存在未知InputType，跳过该记录", ["ActionName", g.urh]) : this.iWM(o, g.urh, r, g, "CombinationAction")
            }
            for ([n, i] of o)
                for (var [a, s] of i)
                {
                    var p = this.rWM(s.yL_, n, a, !1);
                    p && e.push(
                    {
                        ActionName: n,
                        BindingType: a,
                        ExclusiveType: InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(a),
                        Version: s.K7n,
                        KeyMap: p
                    })
                }
        }
        return e
    }
    static tWM(t)
    {
        var e = [];
        if (t && 0 !== t.length)
        {
            var n, i;
            o = new Map;
            for (const l of t)
            {
                var r = this.V$M(l.q1f);
                void 0 === r ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合Axis记录存在未知InputType，跳过该记录", ["AxisName", l.crh]) : this.iWM(o, l.crh, r, l, "CombinationAxis")
            }
            for ([n, i] of o)
            {
                var a = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByAxisName(n);
                if (a)
                    for (var [s, p] of i)
                    {
                        var g = this.rWM(p.yL_, n, s, !0);
                        if (g)
                        {
                            let t = !0;
                            for (var [_] of g)
                            {
                                var u = a.GetSourceAxisValueByBindingType(_, s);
                                if (void 0 === u || !Number.isFinite(u))
                                {
                                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合Axis记录的副键找不到有效的轴输入值，该身份保留默认值", ["AxisName", n], ["secondaryKeyName", _], ["bindingType", s]);
                                    t = !1;
                                    break
                                }
                            }
                            t && e.push(
                            {
                                AxisName: n,
                                BindingType: s,
                                ExclusiveType: InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(s),
                                Version: p.K7n,
                                KeyMap: g
                            })
                        }
                    }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合Axis记录存在未知AxisName，跳过该记录", ["AxisName", n])
            }
        }
        return e
    }
    static rWM(t, e, n, i)
    {
        var o = new Map;
        for (const s of t ?? [])
        {
            var r = s.srh ?? [];
            if (r.length !== COMBINATION_KEY_NAME_COUNT) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合键记录的键对结构错误，该身份保留默认值", ["Name", e], ["bindingType", n], ["keyNameList", r]));
            var a = r[0];
            r = r[1];
            if (!a || !r) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合键记录的键名无效，该身份保留默认值", ["Name", e], ["bindingType", n], ["mainKeyName", a], ["secondaryKeyName", r]));
            i ? o.set(r, a) : o.set(a, r)
        }
        return o
    }
    static K$M(t, e)
    {
        var n = this.oWM(t, e) || !1;
        return n = this.nWM(t, e) || n;
        n = this.sWM(t, e) || n;
        this.aWM(t, e) || n
    }
    static hWM(t, e, n)
    {
        n <= 0 || Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "服务端键位记录的版本号落后于配置表，这些键位保留配置表默认值", ["Category", t], ["InputControllerType", e], ["OutdatedCount", n])
    }
    static oWM(t, e)
    {
        let n = !1;
        i = 0;
        var o = 1 === t.InputControllerType;
        for (const a of t.ActionOverrides)
        {
            var r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(a.ActionName);
            r ? (o ? r.GetKeyboardVersion(a.ExclusiveType) : r.GetGamepadVersion(a.ExclusiveType)) > a.Version ? (n = !0, e.ActionSkipped++, e.VersionOutdated++, i++) : (o ? (r.SetKeyboardKeys(a.KeyNameList, a.BindingType); r.SetKeyboardVersion(a.Version, a.ExclusiveType), InputSettingsManager_1.InputSettingsManager.MarkAppliedKeyboardActionOverride(a.ActionName, a.BindingType)) : (r.SetGamepadKeys(a.KeyNameList, a.BindingType); r.SetGamepadVersion(a.Version, a.ExclusiveType)), e.ActionApplied++) : e.ActionSkipped++
        }
        return this.hWM("Action", t.InputControllerType, i), n
    }
    static nWM(t, e)
    {
        let n = !1;
        i = 0;
        var o = 1 === t.InputControllerType;
        for (const a of t.AxisOverrides)
        {
            var r = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(a.AxisName);
            r ? (o ? r.GetKeyboardVersion(a.ExclusiveType) : r.GetGamepadVersion(a.ExclusiveType)) > a.Version ? (n = !0, e.AxisSkipped++, e.VersionOutdated++, i++) : (o ? (r.SetKeyboardKeys(a.KeyScaleMap, a.BindingType); r.SetKeyboardVersion(a.Version, a.ExclusiveType), InputSettingsManager_1.InputSettingsManager.MarkAppliedKeyboardAxisOverride(a.AxisName, a.BindingType)) : (r.SetGamepadKeys(a.KeyScaleMap, a.BindingType); r.SetGamepadVersion(a.Version, a.ExclusiveType)), e.AxisApplied++) : e.AxisSkipped++
        }
        return this.hWM("Axis", t.InputControllerType, i), n
    }
    static sWM(t, e)
    {
        let n = !1;
        i = 0;
        var o = 1 === t.InputControllerType;
        for (const a of t.CombinationActionOverrides)
        {
            var r = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(a.ActionName);
            r ? (o ? r.GetKeyboardVersion(a.ExclusiveType) : r.GetGamepadVersion(a.ExclusiveType)) > a.Version ? (n = !0, e.CombinationActionSkipped++, e.VersionOutdated++, i++) : InputSettingsManager_1.InputSettingsManager.IsNotInSettingsCombinationAction(a.ActionName, a.ExclusiveType, t.InputControllerType) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "组合Action不在改键设置中，该身份保留默认值", ["ActionName", a.ActionName], ["InputControllerType", t.InputControllerType], ["bindingType", a.BindingType]), e.CombinationActionSkipped++) : (InputSettingsManager_1.InputSettingsManager.ReplaceCombinationActionDeviceKeyMap(a.ActionName, t.InputControllerType, a.BindingType, a.KeyMap), o ? (r.SetKeyboardVersion(a.Version, a.ExclusiveType), InputSettingsManager_1.InputSettingsManager.MarkAppliedKeyboardCombinationActionOverride(a.ActionName, a.BindingType)) : r.SetGamepadVersion(a.Version, a.ExclusiveType), e.CombinationActionApplied++) : e.CombinationActionSkipped++
        }
        return this.hWM("CombinationAction", t.InputControllerType, i), n
    }
    static aWM(t, e)
    {
        let n = !1;
        i = 0;
        var o = 1 === t.InputControllerType;
        for (const a of t.CombinationAxisOverrides)
        {
            var r = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByAxisName(a.AxisName);
            r ? (o ? r.GetKeyboardVersion(a.ExclusiveType) : r.GetGamepadVersion(a.ExclusiveType)) > a.Version ? (n = !0, e.CombinationAxisSkipped++, e.VersionOutdated++, i++) : (InputSettingsManager_1.InputSettingsManager.ReplaceCombinationAxisDeviceKeyMap(a.AxisName, t.InputControllerType, a.BindingType, a.KeyMap), o ? (r.SetKeyboardVersion(a.Version, a.ExclusiveType), InputSettingsManager_1.InputSettingsManager.MarkAppliedKeyboardCombinationAxisOverride(a.AxisName, a.BindingType)) : r.SetGamepadVersion(a.Version, a.ExclusiveType), e.CombinationAxisApplied++) : e.CombinationAxisSkipped++
        }
        return this.hWM("CombinationAxis", t.InputControllerType, i), n
    }
    static lHg(t, e)
    {
        var t = KeySettingById_1.configKeySettingById.GetConfig(t);
        n = e.ActionOrAxisName;
        i = 1 === e.ActionOrAxis;
        o = t.ActionOrAxisName;
        r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(o);
        a = [];
        s = new Map;
        p = InputSettingsManager_1.InputSettingsManager.GetBindTypeByExclusiveType(e.ExclusiveType);
        if (i)
        {
            var g = InputSettingsManager_1.InputSettingsManager.GetActionBinding(n);
            _ = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(n);
            switch (e.InputControllerType)
            {
                case 1:
                    g.GetPcKeyNameList(a), _?.GetPcKeyNameMap(s, p);
                    break;
                case 2:
                    g.GetGamepadKeyNameList(a), _?.GetGamepadKeyNameMapByBindingType(s, p);
                    break;
                default:
                    g.GetKeyNameList(a)
            }
        }
        else
        {
            var u = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(n);
            if (!u) return;
            var l = e.PcAxisValue;
            v = e.XBoxAxisValue;
            c = new Map;
            switch (e.InputControllerType)
            {
                case 1:
                    u.GetPcKeyScaleMap(c, p);
                    for (var [S, I] of c) I === l && (I = InputKeyUtils_1.InputKeyUtils.ConvertKeyToActionOrAxis(S, !0), a.push(I));
                    break;
                case 2:
                    u.GetGamepadKeyScaleMap(c, p);
                    for (var [f, A] of c) A === v && (A = InputKeyUtils_1.InputKeyUtils.ConvertKeyToActionOrAxis(f, !0), a.push(A))
            }
        }
        switch (e.InputControllerType)
        {
            case 1:
                r?.SetKeyboardKeys(a, p), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionKeyboardKeys(o, s, p);
                break;
            case 2:
                r?.SetGamepadKeys(a, p), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionGamepadKeys(o, s, p);
                break;
            default:
                r?.SetKeys(a, p)
        }
        t = [];
        r?.GetKeyNameList(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "处理键位联动问题", ["ActionOrAxisName", n], ["IsAction", i], ["Type", e.InputControllerType], ["LinkActionName", o], ["KeyNames", a], ["after", t])
    }
    static aY1()
    {
        for (const e of KeySettingAll_1.configKeySettingAll.GetConfigList())
        {
            var t = e.ConnectedKeySettingIdList;
            if (!(t.length <= 0))
                for (const n of t) this.lHg(n, e)
        }
    }
    static HandleBothActionSyncAllExclusiveKey()
    {
        for (const n of KeySettingAll_1.configKeySettingAll.GetConfigList())
            if (2 === n.BothActionName.length && n.BothActionSyncAllExclusive)
                for (const i of n.BothActionName)
                {
                    var t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(i);
                    if (t)
                    {
                        var e = [];
                        t.GetKeyNameListByBindingType(e, 0);
                        for (const o of InputBindingDefine_1.inputBindingTypesArray) 0 !== o && t.SetKeys(e, o)
                    }
                }
    }
    static Q$M(t)
    {
        var e = [];
        for (const r of InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingMap().keys()) e.push(r);
        for (const a of e)
        {
            var n = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(a);
            if (n)
            {
                var i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(a);
                if (i)
                    for (const s of InputBindingDefine_1.inputBindingTypesArray)
                    {
                        var o = new Map;
                        n.GetGamepadKeyNameMapByBindingType(o, s), o.size <= 0 || (i.GetGamepadKeyNameListByBindingType(o = [], s), o.length <= 0) || "Gamepad_Invalid" === o[0] || (InputSettingsManager_1.InputSettingsManager.ReplaceCombinationActionDeviceKeyMap(a, 2, s, new Map), t.ExclusivityCleared++)
                    }
            }
        }
        0 < t.ExclusivityCleared && Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "手柄同名单键有效，已清除对应的组合键配置", ["ClearedCount", t.ExclusivityCleared])
    }
    static Ttl()
    {
        var t = new Protocol_1.Aki.Protocol.Zih;
        e = new Protocol_1.Aki.Protocol.eA_;
        n = new Protocol_1.Aki.Protocol.eA_;
        return e.irh = Protocol_1.Aki.Protocol.ZR_.Proto_Mouse;
        e.grh = InputSettingsManager_1.InputSettingsManager.DeviceLang;
        n.irh = Protocol_1.Aki.Protocol.ZR_.uVn, InputSettingsController.F_f(e, n), InputSettingsController.N_f(e, n), InputSettingsController.V_f(e, n), InputSettingsController.H_f(e, n);
        t.trh = [e, n], Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "已构建待上传的完整键位数据", ["DeviceSubType", e.grh], ["KeyboardAction", e.zR_.length], ["KeyboardAxis", e.JR_.length], ["KeyboardCombinationAction", e.O1f.length], ["KeyboardCombinationAxis", e.G1f.length], ["GamepadAction", n.zR_.length], ["GamepadAxis", n.JR_.length], ["GamepadCombinationAction", n.O1f.length], ["GamepadCombinationAxis", n.G1f.length]), t
    }
    static F_f(t, e)
    {
        var n, i;
        for ([n, i] of InputSettingsManager_1.InputSettingsManager.GetActionBindingMap())
        {
            var o, r;
            a = new Map;
            i.GetAllPcKeyNameMap(a);
            for ([o, r] of a)
            {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(o);
                s = i.GetKeyboardVersion(s);
                this.arh(n, t, r, s, o)
            }
            var p, g;
            a = new Map;
            i.GetAllGamepadKeyNameMap(a);
            for ([p, g] of a)
            {
                var _ = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(p);
                _ = i.GetGamepadVersion(_);
                this.arh(n, e, g, _, p)
            }
        }
    }
    static N_f(t, e)
    {
        var n, i;
        for ([n, i] of InputSettingsManager_1.InputSettingsManager.GetAxisBindingMap())
        {
            var o, r;
            a = new Map;
            i.GetAllPcKeyScaleMap(a);
            for ([o, r] of a)
            {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(o);
                s = i.GetKeyboardVersion(s);
                this.hrh(n, t, r, s, o)
            }
            var p, g;
            a = new Map;
            i.GetAllGamepadKeyScaleMap(a);
            for ([p, g] of a)
            {
                var _ = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(p);
                _ = i.GetGamepadVersion(_);
                this.hrh(n, e, g, _, p)
            }
        }
    }
    static V_f(t, e)
    {
        var n, i;
        for ([n, i] of InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingMap())
        {
            var o, r;
            a = new Map;
            i.GetAllPcKeyNameMap(a);
            for ([o, r] of a)
            {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(o);
                s = i.GetKeyboardVersion(s);
                this.lrh(n, t, r, s, o)
            }
            var p, g;
            a = new Map;
            i.GetAllGamepadKeyNameMap(a);
            for ([p, g] of a)
            {
                var _ = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(p);
                _ = i.GetGamepadVersion(_);
                this.lrh(n, e, g, _, p)
            }
        }
    }
    static H_f(t, e)
    {
        var n, i;
        for ([n, i] of InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingMap())
        {
            var o, r;
            a = new Map;
            i.GetAllPcKeyNameMap(a);
            for ([o, r] of a)
            {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(o);
                s = i.GetKeyboardVersion(s);
                this._rh(n, t, r, s, o)
            }
            var p, g;
            a = new Map;
            i.GetAllGamepadKeyNameMap(a);
            for ([p, g] of a)
            {
                var _ = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(p);
                _ = i.GetGamepadVersion(_);
                this._rh(n, e, g, _, p)
            }
        }
    }
    static arh(t, e, n, i, o)
    {
        var o = InputSettingsController.G_f.get(o);
        r = new Protocol_1.Aki.Protocol.zR_;
        r.urh = t;
        r.K7n = i;
        r.q1f = o;
        r.srh = n, e.zR_.push(r)
    }
    static hrh(t, e, n, i, o)
    {
        var r, a;
        o = InputSettingsController.G_f.get(o);
        s = new Protocol_1.Aki.Protocol.JR_;
        s.crh = t;
        s.K7n = i;
        s.q1f = o;
        for ([r, a] of n)
        {
            var p = Math.round(a * AXIS_SCALE_PROTOCOL_FACTOR);
            s.vL_[r] = p
        }
        e.JR_.push(s)
    }
    static lrh(t, e, n, i, o)
    {
        var r, a;
        o = InputSettingsController.G_f.get(o);
        s = new Protocol_1.Aki.Protocol.EL_;
        s.urh = t;
        s.K7n = i;
        s.q1f = o;
        for ([r, a] of n)
        {
            var p = new Protocol_1.Aki.Protocol.YR_;
            p.srh = [r, a], s.yL_.push(p)
        }
        e.O1f.push(s)
    }
    static _rh(t, e, n, i, o)
    {
        var r, a;
        o = InputSettingsController.G_f.get(o);
        s = new Protocol_1.Aki.Protocol.IL_;
        s.crh = t;
        s.K7n = i;
        s.q1f = o;
        for ([r, a] of n)
        {
            var p = new Protocol_1.Aki.Protocol.YR_;
            p.srh = [a, r], s.yL_.push(p)
        }
        e.G1f.push(s)
    }
}
exports.InputSettingsController = InputSettingsController, (_a = InputSettingsController).G_f = new Map([[0, Protocol_1.Aki.Protocol.F1f.Proto_Normal], [1, Protocol_1.Aki.Protocol.F1f.Proto_Motorcycle]]);
InputSettingsController.Wvi = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "登录直接请求服务端输入数据"), _a.InputSettingRequest()
};
InputSettingsController.zih = t =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "服务端通知更新按键信息"), t?.Zih ? _a.j$M(t.Zih) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingUpdateNotify) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "输入设置通知缺少InputSettingData，保留当前状态")
};
InputSettingsController.Jih = t =>
{
    t?.Zih ? (t = t.Zih).trh.length <= 0 ? (_a.N$M(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingResponse)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 96, "使用服务端键位数据重建本地输入"), _a.j$M(t) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingResponse)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 96, "输入设置响应缺少InputSettingData，保留当前状态")
};
InputSettingsController.erh = t =>
{
    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 16404)
};
//# sourceMappingURL=InputSettingsController.js.map
