"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputSettingsController = void 0;
const Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    KeySettingAll_1 = require("../../Core/Define/ConfigQuery/KeySettingAll"),
    KeySettingById_1 = require("../../Core/Define/ConfigQuery/KeySettingById"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    Platform_1 = require("../../Launcher/Platform/Platform"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    GameSettingsUtils_1 = require("../GameSettings/GameSettingsUtils"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    InputBindingDefine_1 = require("./Binding/InputBindingDefine"),
    InputKeyUtils_1 = require("./InputKeyUtils"),
    InputSettings_1 = require("./InputSettings"),
    InputSettingsManager_1 = require("./InputSettingsManager"),
    LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
class InputSettingsController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Net_1.Net.Register(19716, InputSettingsController.zih), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(19716), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static I1h() {
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1), ModelManager_1.ModelManager.LoginModel.IsNewAccount ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "新号没有输入数据，还原至配置表配置"), InputSettingsManager_1.InputSettingsManager.ResetDefaultInputKey()) : Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "老号没有输入数据，默认本地存储按键"), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1)
    }
    static InputSettingRequest() {
        var t = new Protocol_1.Aki.Protocol.jf_;
        Net_1.Net.Call(27553, Protocol_1.Aki.Protocol.jf_.create(t), this.Jih)
    }
    static InputSettingUpdateRequest(t) {
        var e = new Protocol_1.Aki.Protocol.$f_;
        e.Zih = this.Ttl(t), Net_1.Net.Call(27544, Protocol_1.Aki.Protocol.$f_.create(e), this.erh)
    }
    static O_f(t) {
        for (var [e, n] of this.G_f)
            if (n === t) return e;
        return 0
    }
    static B9g(t, e) {
        var t = KeySettingById_1.configKeySettingById.GetConfig(t),
            n = e.ActionOrAxisName,
            a = 1 === e.ActionOrAxis,
            o = t.ActionOrAxisName,
            r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(o),
            i = [],
            g = new Map,
            s = InputSettingsManager_1.InputSettingsManager.GetBindTypeByExclusiveType(e.ExclusiveType);
        if (a) {
            var _ = InputSettingsManager_1.InputSettingsManager.GetActionBinding(n),
                u = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(n);
            switch (e.InputControllerType) {
                case 1:
                    _.GetPcKeyNameList(i), u?.GetPcKeyNameMap(g, s);
                    break;
                case 2:
                    _.GetGamepadKeyNameList(i), u?.GetGamepadKeyNameMapByBindingType(g, s);
                    break;
                default:
                    _.GetKeyNameList(i)
            }
        } else {
            var p = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(n);
            if (!p) return;
            var l = e.PcAxisValue,
                S = e.XBoxAxisValue,
                I = new Map;
            switch (e.InputControllerType) {
                case 1:
                    p.GetPcKeyScaleMap(I, s);
                    for (var [c, f] of I) f === l && (f = InputKeyUtils_1.InputKeyUtils.ConvertKeyToActionOrAxis(c, !0), i.push(f));
                    break;
                case 2:
                    p.GetGamepadKeyScaleMap(I, s);
                    for (var [M, v] of I) v === S && (v = InputKeyUtils_1.InputKeyUtils.ConvertKeyToActionOrAxis(M, !0), i.push(v))
            }
        }
        switch (e.InputControllerType) {
            case 1:
                r?.SetKeyboardKeys(i, s), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionKeyboardKeys(o, g, s);
                break;
            case 2:
                r?.SetGamepadKeys(i, s), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionGamepadKeys(o, g, s);
                break;
            default:
                r?.SetKeys(i, s)
        }
        t = [];
        r?.GetKeyNameList(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "处理键位联动问题", ["ActionOrAxisName", n], ["IsAction", a], ["Type", e.InputControllerType], ["LinkActionName", o], ["KeyNames", i], ["after", t])
    }
    static aY1() {
        for (const e of KeySettingAll_1.configKeySettingAll.GetConfigList()) {
            var t = e.ConnectedKeySettingIdList;
            if (!(t.length <= 0))
                for (const n of t) this.B9g(n, e)
        }
    }
    static HandleBothActionSyncAllExclusiveKey() {
        for (const n of KeySettingAll_1.configKeySettingAll.GetConfigList())
            if (2 === n.BothActionName.length && n.BothActionSyncAllExclusive)
                for (const a of n.BothActionName) {
                    var t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(a);
                    if (t) {
                        var e = [];
                        t.GetKeyNameListByBindingType(e, 0);
                        for (const o of InputBindingDefine_1.inputBindingTypesArray) 0 !== o && t.SetKeys(e, o)
                    }
                }
    }
    static RefreshInputSettingsFromProtoData(n) {
        if (!n || !n.trh || n.trh.length <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[RefreshInputSettingsFromProtoData]服务端没有数据，使用本地配置"), this.I1h(), GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType);
        else {
            InputSettingsManager_1.InputSettingsManager.ClearServerExistingData(), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1);
            let t = "";
            let e = !1;
            for (const r of n.trh) {
                var a = r.irh,
                    o = (a === Protocol_1.Aki.Protocol.ZR_.Proto_Mouse && (t = InputSettingsManager_1.InputSettingsManager.DeviceLang, InputSettingsManager_1.InputSettingsManager.DeviceLang = r.grh), this.rrh(r.O1f, a, r.grh)),
                    o = (e = e || o, this.orh(r.zR_, a, r.grh)),
                    o = (e = e || o, this.nrh(r.JR_, a, r.grh));
                e = e || o
            }
            this.aY1(), this.HandleBothActionSyncAllExclusiveKey(), Platform_1.Platform.IsPcPlatform() && InputSettingsManager_1.InputSettingsManager.ChangeActionAndAxisPcKeys(t, !0), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1), e ? this.InputSettingUpdateRequest(!1) : GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType)
        }
    }
    static orh(t, e, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllActionKeys(), !1;
        var a = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let o = !1;
        for (const y of t) {
            var r = y.urh,
                i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(r);
            if (i) {
                InputSettingsManager_1.InputSettingsManager.AddServerExistingAction(r);
                var g = y.K7n,
                    s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.O_f(y.q1f));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var _ = i.GetKeyboardVersion(s);
                        if (o = o || g < _, g < _) {
                            _ = a?.GetActionMappingConfigByActionName(r);
                            if (!_) continue;
                            let t = [];
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboardLang(n) ? _.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetActionPcKeys(_);
                            var u = InputSettingsController.O_f(y.q1f),
                                _ = (i.SetKeyboardKeys(t, u), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(r));
                            if (_) {
                                var p, l, S = new Map;
                                _.GetPcKeyNameMap(S, u);
                                for ([p, l] of S) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(r, p, l, u)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", r], ["keyNameList", t])
                        } else {
                            _ = y.srh, S = InputSettingsController.O_f(y.q1f);
                            i.SetKeyboardKeys(_, S), i.SetKeyboardVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", r], ["keyNameList", _])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        _ = i.GetGamepadVersion(s);
                        if (o = o || g < _, g < _) {
                            var I = a?.GetActionMappingConfigByActionName(r);
                            if (!I) continue;
                            var I = I.GamepadKeys,
                                c = InputSettingsController.O_f(y.q1f),
                                f = (i.SetGamepadKeys(I, c), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(r));
                            if (f) {
                                var M, v, L = new Map;
                                f.GetGamepadKeyNameMapByBindingType(L, c);
                                for ([M, v] of L) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(r, M, v, c)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", r], ["keyNameList", I])
                        } else {
                            var f = y.srh,
                                m = InputSettingsController.O_f(y.q1f);
                            if (i.SetGamepadKeys(f, m), i.SetGamepadVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", r], ["keyNameList", f]), 0 < f.length && "Gamepad_Invalid" !== f[0]) {
                                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "Proto_InputSettingData服务器发现有单键配置,尝试删除本地组合键配置", ["actionName", r], ["keyNameList", f]);
                                L = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(r);
                                if (L) {
                                    var C, P, I = new Map;
                                    L.GetGamepadKeyNameMapByBindingType(I, m);
                                    for ([C, P] of I) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(r, C, P, m)
                                }
                            }
                        }
                }
            }
        }
        return o
    }
    static nrh(t, e, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["axisMap", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllAxisKeys(), !1;
        var a = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let o = !1;
        for (const v of t) {
            var r = v.crh,
                i = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(r);
            if (i) {
                InputSettingsManager_1.InputSettingsManager.AddServerExistingAxisName(r);
                var g = v.K7n,
                    s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.O_f(v.q1f));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var _ = i.GetKeyboardVersion(s);
                        if (o = o || g < _, g < _) {
                            _ = a?.GetAxisMappingConfigByAxisName(r);
                            if (!_) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboardLang(n) ? _.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetAxisPcKeys(_);
                            _ = InputSettingsController.O_f(v.q1f);
                            i.SetKeyboardKeys(t, _), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["axisName", r], ["keyboardKeyScaleMap", t])
                        } else {
                            var u = new Map,
                                p = v.vL_;
                            for (const L of Object.keys(p)) {
                                var l = p[L];
                                u.set(L, l / 1e3)
                            }
                            _ = InputSettingsController.O_f(v.q1f);
                            i.SetKeyboardKeys(u, _), i.SetKeyboardVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新键鼠输入按键", ["actionName", r], ["keyScaleMap", u])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        _ = i.GetGamepadVersion(s);
                        if (o = o || g < _, g < _) {
                            var S = a?.GetAxisMappingConfigByAxisName(r);
                            if (!S) continue;
                            var S = S.GamepadKeys,
                                I = InputSettingsController.O_f(v.q1f);
                            i.SetGamepadKeys(S, I), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，手柄配置版本号大于服务端版本号，手柄使用默认配置", ["axisName", r], ["gamepadKeyScaleMap", S])
                        } else {
                            var c = new Map,
                                f = v.vL_;
                            for (const m of Object.keys(f)) {
                                var M = f[m];
                                c.set(m, M / 1e3)
                            }
                            I = InputSettingsController.O_f(v.q1f);
                            i.SetGamepadKeys(c, I), i.SetGamepadVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新手柄输入按键", ["actionName", r], ["gamepadKeyScaleMap", c])
                        }
                }
            }
        }
        return o
    }
    static rrh(t, e, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshCombinationActionKeys(), !1;
        let a = !1;
        var o = ConfigManager_1.ConfigManager.InputSettingsConfig;
        for (const c of t) {
            var r = c.urh,
                i = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(r);
            if (i) {
                InputSettingsManager_1.InputSettingsManager.AddServerExistingCombinationActionName(r);
                var g = c.K7n,
                    s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.O_f(c.q1f));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var _ = i.GetKeyboardVersion(s);
                        if (a = a || g < _, g < _) {
                            _ = o?.GetCombinationActionConfigByActionName(r);
                            if (!_) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboardLang(n) ? _.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetCombinationActionPcKeys(_);
                            _ = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(r, t, _), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新CombinationAction输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", r], ["keyboardKeys", t])
                        } else if (InputSettingsManager_1.InputSettingsManager.IsNotInSettingsCombinationAction(r, s, 1)) {
                            _ = o?.GetCombinationActionConfigByActionName(r);
                            if (!_) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboardLang(n) ? _.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetCombinationActionPcKeys(_);
                            _ = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(r, t, _), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，原始组合键不在改键设置中，键鼠使用默认配置", ["actionName", r], ["keyboardKeys", t])
                        } else {
                            var u = new Map;
                            for (const f of c.yL_) u.set(f.srh[0], f.srh[1]);
                            _ = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(r, u, _), i.SetKeyboardVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", r], ["keyNameMap", u])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        _ = i.GetGamepadVersion(s);
                        if (a = a || g < _, g < _) {
                            var p = o?.GetCombinationActionConfigByActionName(r);
                            if (!p) continue;
                            var p = p.GamepadKeys,
                                l = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(r, p, l), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", r], ["gamepadKeys", p])
                        } else if (InputSettingsManager_1.InputSettingsManager.IsNotInSettingsCombinationAction(r, s, 2)) {
                            l = o?.GetCombinationActionConfigByActionName(r);
                            if (!l) continue;
                            var p = l.GamepadKeys,
                                S = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(r, p, S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，原始组合键不在改键设置中，手柄使用默认配置", ["actionName", r], ["gamepadKeys", p])
                        } else {
                            var I = new Map;
                            for (const M of c.yL_) I.set(M.srh[0], M.srh[1]);
                            S = InputSettingsController.O_f(c.q1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(r, I, S), i.SetGamepadVersion(g, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", r], ["keyNameMap", I])
                        }
                }
            }
        }
        return a
    }
    static Ttl(t) {
        var e = new Protocol_1.Aki.Protocol.Zih,
            n = new Protocol_1.Aki.Protocol.eA_,
            a = new Protocol_1.Aki.Protocol.eA_;
        return n.irh = Protocol_1.Aki.Protocol.ZR_.Proto_Mouse, n.grh = InputSettingsManager_1.InputSettingsManager.DeviceLang, a.irh = Protocol_1.Aki.Protocol.ZR_.uVn, InputSettingsController.F_f(t, n, a), InputSettingsController.N_f(t, n, a), InputSettingsController.V_f(t, n, a), InputSettingsController.H_f(t, n, a), e.trh = [n, a], e
    }
    static F_f(t, e, n) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetActionBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.arh(a, e, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.arh(a, n, u, p, _)
            }
        }
    }
    static N_f(t, e, n) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetAxisBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyScaleMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.hrh(a, e, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyScaleMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.hrh(a, n, u, p, _)
            }
        }
    }
    static V_f(t, e, n) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.lrh(a, e, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.lrh(a, n, u, p, _)
            }
        }
    }
    static H_f(t, e, n) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this._rh(a, e, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this._rh(a, n, u, p, _)
            }
        }
    }
    static arh(t, e, n, a, o) {
        var o = InputSettingsController.G_f.get(o),
            r = new Protocol_1.Aki.Protocol.zR_;
        r.urh = t, r.K7n = a, r.q1f = o, r.srh = n, e.zR_.push(r)
    }
    static hrh(t, e, n, a, o) {
        var r, i, o = InputSettingsController.G_f.get(o),
            g = new Protocol_1.Aki.Protocol.JR_;
        g.crh = t, g.K7n = a, g.q1f = o;
        for ([r, i] of n) {
            var s = Math.round(1e3 * i);
            g.vL_[r] = s
        }
        e.JR_.push(g)
    }
    static lrh(t, e, n, a, o) {
        var r, i, o = InputSettingsController.G_f.get(o),
            g = new Protocol_1.Aki.Protocol.EL_;
        g.urh = t, g.K7n = a, g.q1f = o;
        for ([r, i] of n) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        e.O1f.push(g)
    }
    static _rh(t, e, n, a, o) {
        var r, i, o = InputSettingsController.G_f.get(o),
            g = new Protocol_1.Aki.Protocol.IL_;
        g.crh = t, g.K7n = a, g.q1f = o;
        for ([r, i] of n) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        e.G1f.push(g)
    }
}
exports.InputSettingsController = InputSettingsController, (_a = InputSettingsController).G_f = new Map([
    [0, Protocol_1.Aki.Protocol.F1f.Proto_Normal],
    [1, Protocol_1.Aki.Protocol.F1f.Proto_Motorcycle]
]), InputSettingsController.Wvi = () => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "登录直接请求服务端输入数据"), _a.InputSettingRequest()
}, InputSettingsController.zih = t => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "服务端通知更新按键信息"), _a.RefreshInputSettingsFromProtoData(t.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingUpdateNotify)
}, InputSettingsController.Jih = t => {
    !t || !t.Zih || t.Zih.trh.length <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端没有数据，使用本地配置并同步给服务端"), _a.I1h(), Platform_1.Platform.IsMobilePlatform() || _a.InputSettingUpdateRequest(!ModelManager_1.ModelManager.LoginModel.IsNewAccount)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端有对应数据,使用服务端数据刷新本地输入数据"), _a.RefreshInputSettingsFromProtoData(t?.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingResponse))
}, InputSettingsController.erh = t => {
    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 21568)
};
//# sourceMappingURL=InputSettingsController.js.map