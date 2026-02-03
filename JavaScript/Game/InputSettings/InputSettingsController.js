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
    InputSettings_1 = require("./InputSettings"),
    InputSettingsManager_1 = require("./InputSettingsManager"),
    LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
class InputSettingsController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Net_1.Net.Register(25855, InputSettingsController.zih), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(25855), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static I1h() {
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1), ModelManager_1.ModelManager.LoginModel.IsNewAccount ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "新号没有输入数据，还原至配置表配置"), InputSettingsManager_1.InputSettingsManager.ResetDefaultInputKey()) : Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "老号没有输入数据，默认本地存储按键"), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1)
    }
    static InputSettingRequest() {
        var t = new Protocol_1.Aki.Protocol.jf_;
        Net_1.Net.Call(21390, Protocol_1.Aki.Protocol.jf_.create(t), this.Jih)
    }
    static InputSettingUpdateRequest(t) {
        var n = new Protocol_1.Aki.Protocol.$f_;
        n.Zih = this.Ttl(t), Net_1.Net.Call(16757, Protocol_1.Aki.Protocol.$f_.create(n), this.erh)
    }
    static E_f(t) {
        for (var [n, e] of this.I_f)
            if (e === t) return n;
        return 0
    }
    static aY1() {
        for (const u of KeySettingAll_1.configKeySettingAll.GetConfigList()) {
            var t = u.ConnectedKeySettingIdList;
            if (!(t.length <= 0))
                for (const p of t) {
                    var n = KeySettingById_1.configKeySettingById.GetConfig(p),
                        e = u.ActionOrAxisName,
                        a = InputSettingsManager_1.InputSettingsManager.GetActionBinding(e),
                        o = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(e),
                        r = n.ActionOrAxisName,
                        i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(r),
                        g = [],
                        s = new Map,
                        _ = InputSettingsManager_1.InputSettingsManager.GetBindTypeByExclusiveType(u.ExclusiveType);
                    switch (u.InputControllerType) {
                        case 1:
                            a.GetPcKeyNameList(g), i?.SetKeyboardKeys(g, _), o?.GetPcKeyNameMap(s, _), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionKeyboardKeys(r, s, _);
                            break;
                        case 2:
                            a.GetGamepadKeyNameList(g), i?.SetGamepadKeys(g, _), o?.GetGamepadKeyNameMapByBindingType(s, _), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionGamepadKeys(r, s, _);
                            break;
                        default:
                            a.GetKeyNameList(g), i?.SetKeys(g, _)
                    }
                    n = [];
                    i?.GetKeyNameList(n), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "处理键位联动问题", ["ActionName", e], ["Type", u.InputControllerType], ["LinkActionName", r], ["KeyNames", g], ["after", n])
                }
        }
    }
    static HandleBothActionSyncAllExclusiveKey() {
        for (const e of KeySettingAll_1.configKeySettingAll.GetConfigList())
            if (2 === e.BothActionName.length && e.BothActionSyncAllExclusive)
                for (const a of e.BothActionName) {
                    var t = InputSettingsManager_1.InputSettingsManager.GetActionBinding(a);
                    if (t) {
                        var n = [];
                        t.GetKeyNameListByBindingType(n, 0);
                        for (const o of InputBindingDefine_1.inputBindingTypesArray) 0 !== o && t.SetKeys(n, o)
                    }
                }
    }
    static RefreshInputSettingsFromProtoData(e) {
        if (!e || !e.trh || e.trh.length <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[RefreshInputSettingsFromProtoData]服务端没有数据，使用本地配置"), this.I1h(), GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType);
        else {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1);
            let t = "";
            let n = !1;
            for (const r of e.trh) {
                var a = r.irh,
                    o = (a === Protocol_1.Aki.Protocol.ZR_.Proto_Mouse && (t = InputSettingsManager_1.InputSettingsManager.DeviceLang, InputSettingsManager_1.InputSettingsManager.DeviceLang = r.grh), this.rrh(r.E1f, a)),
                    o = (n = n || o, this.orh(r.zR_, a)),
                    o = (n = n || o, this.nrh(r.JR_, a));
                n = n || o
            }
            this.aY1(), this.HandleBothActionSyncAllExclusiveKey(), Platform_1.Platform.IsPcPlatform() && InputSettingsManager_1.InputSettingsManager.ChangeActionAndAxisPcKeys(t), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1), n ? this.InputSettingUpdateRequest(!1) : GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType)
        }
    }
    static orh(t, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllActionKeys(!0), !1;
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let a = !1;
        for (const P of t) {
            var o = P.urh,
                r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(o);
            if (r) {
                var i = P.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.E_f(P.M1f));
                switch (n) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (a = a || i < s, i < s) {
                            s = e?.GetActionMappingConfigByActionName(o);
                            if (!s) continue;
                            let t = [];
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetActionPcKeys(s);
                            var _ = InputSettingsController.E_f(P.M1f),
                                s = (r.SetKeyboardKeys(t, _), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(o));
                            if (s) {
                                var u, p, l = new Map;
                                s.GetPcKeyNameMap(l, _);
                                for ([u, p] of l) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(o, u, p, _)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", o], ["keyNameList", t])
                        } else {
                            s = P.srh, l = InputSettingsController.E_f(P.M1f);
                            r.SetKeyboardKeys(s, l), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", o], ["keyNameList", s])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (a = a || i < s, i < s) {
                            var S = e?.GetActionMappingConfigByActionName(o);
                            if (!S) continue;
                            var S = S.GamepadKeys,
                                I = InputSettingsController.E_f(P.M1f),
                                c = (r.SetGamepadKeys(S, I), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(o));
                            if (c) {
                                var f, M, v = new Map;
                                c.GetGamepadKeyNameMapByBindingType(v, I);
                                for ([f, M] of v) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(o, f, M, I)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", o], ["keyNameList", S])
                        } else {
                            var c = P.srh,
                                L = InputSettingsController.E_f(P.M1f);
                            if (r.SetGamepadKeys(c, L), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", o], ["keyNameList", c]), 0 < c.length && "Gamepad_Invalid" !== c[0]) {
                                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "Proto_InputSettingData服务器发现有单键配置,尝试删除本地组合键配置", ["actionName", o], ["keyNameList", c]);
                                v = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(o);
                                if (v) {
                                    var m, C, S = new Map;
                                    v.GetGamepadKeyNameMapByBindingType(S, L);
                                    for ([m, C] of S) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(o, m, C, L)
                                }
                            }
                        }
                }
            }
        }
        return a
    }
    static nrh(t, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["axisMap", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllAxisKeys(!0), !1;
        var e = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let a = !1;
        for (const M of t) {
            var o = M.crh,
                r = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(o);
            if (r) {
                var i = M.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.E_f(M.M1f));
                switch (n) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (a = a || i < s, i < s) {
                            s = e?.GetAxisMappingConfigByAxisName(o);
                            if (!s) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetAxisPcKeys(s);
                            s = InputSettingsController.E_f(M.M1f);
                            r.SetKeyboardKeys(t, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["axisName", o], ["keyboardKeyScaleMap", t])
                        } else {
                            var _ = new Map,
                                u = M.vL_;
                            for (const v of Object.keys(u)) {
                                var p = u[v];
                                _.set(v, p / 1e3)
                            }
                            s = InputSettingsController.E_f(M.M1f);
                            r.SetKeyboardKeys(_, s), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新键鼠输入按键", ["actionName", o], ["keyScaleMap", _])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (a = a || i < s, i < s) {
                            var l = e?.GetAxisMappingConfigByAxisName(o);
                            if (!l) continue;
                            var l = l.GamepadKeys,
                                S = InputSettingsController.E_f(M.M1f);
                            r.SetGamepadKeys(l, S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，手柄配置版本号大于服务端版本号，手柄使用默认配置", ["axisName", o], ["gamepadKeyScaleMap", l])
                        } else {
                            var I = new Map,
                                c = M.vL_;
                            for (const L of Object.keys(c)) {
                                var f = c[L];
                                I.set(L, f / 1e3)
                            }
                            S = InputSettingsController.E_f(M.M1f);
                            r.SetGamepadKeys(I, S), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新手柄输入按键", ["actionName", o], ["gamepadKeyScaleMap", I])
                        }
                }
            }
        }
        return a
    }
    static rrh(t, n) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshCombinationActionKeys(!0), !1;
        let e = !1;
        var a = ConfigManager_1.ConfigManager.InputSettingsConfig;
        for (const I of t) {
            var o = I.urh,
                r = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(o);
            if (r) {
                var i = I.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.E_f(I.M1f));
                switch (n) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (e = e || i < s, i < s) {
                            s = a?.GetCombinationActionConfigByActionName(o);
                            if (!s) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetCombinationActionPcKeys(s);
                            s = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(o, t, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新CombinationAction输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", o], ["keyboardKeys", t])
                        } else if (InputSettingsManager_1.InputSettingsManager.IsNotInSettingsCombinationAction(o, g, 1)) {
                            s = a?.GetCombinationActionConfigByActionName(o);
                            if (!s) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetCombinationActionPcKeys(s);
                            s = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(o, t, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，原始组合键不在改键设置中，键鼠使用默认配置", ["actionName", o], ["keyboardKeys", t])
                        } else {
                            var _ = new Map;
                            for (const c of I.yL_) _.set(c.srh[0], c.srh[1]);
                            s = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(o, _, s), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", o], ["keyNameMap", _])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (e = e || i < s, i < s) {
                            var u = a?.GetCombinationActionConfigByActionName(o);
                            if (!u) continue;
                            var u = u.GamepadKeys,
                                p = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(o, u, p), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", o], ["gamepadKeys", u])
                        } else if (InputSettingsManager_1.InputSettingsManager.IsNotInSettingsCombinationAction(o, g, 2)) {
                            p = a?.GetCombinationActionConfigByActionName(o);
                            if (!p) continue;
                            var u = p.GamepadKeys,
                                l = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(o, u, l), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，原始组合键不在改键设置中，手柄使用默认配置", ["actionName", o], ["gamepadKeys", u])
                        } else {
                            var S = new Map;
                            for (const f of I.yL_) S.set(f.srh[0], f.srh[1]);
                            l = InputSettingsController.E_f(I.M1f);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(o, S, l), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", o], ["keyNameMap", S])
                        }
                }
            }
        }
        return e
    }
    static Ttl(t) {
        var n = new Protocol_1.Aki.Protocol.Zih,
            e = new Protocol_1.Aki.Protocol.eA_,
            a = new Protocol_1.Aki.Protocol.eA_;
        return e.irh = Protocol_1.Aki.Protocol.ZR_.Proto_Mouse, e.grh = InputSettingsManager_1.InputSettingsManager.DeviceLang, a.irh = Protocol_1.Aki.Protocol.ZR_.uVn, InputSettingsController.T_f(t, e, a), InputSettingsController.b_f(t, e, a), InputSettingsController.R_f(t, e, a), InputSettingsController.w_f(t, e, a), n.trh = [e, a], n
    }
    static T_f(t, n, e) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetActionBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.arh(a, n, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.arh(a, e, u, p, _)
            }
        }
    }
    static b_f(t, n, e) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetAxisBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyScaleMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.hrh(a, n, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyScaleMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.hrh(a, e, u, p, _)
            }
        }
    }
    static R_f(t, n, e) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this.lrh(a, n, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this.lrh(a, e, u, p, _)
            }
        }
    }
    static w_f(t, n, e) {
        var a, o;
        for ([a, o] of InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingMap()) {
            var r, i, g = new Map;
            o.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : o.GetKeyboardVersion(s);
                this._rh(a, n, i, s, r)
            }
            var _, u, g = new Map;
            o.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : o.GetGamepadVersion(p);
                this._rh(a, e, u, p, _)
            }
        }
    }
    static arh(t, n, e, a, o) {
        var o = InputSettingsController.I_f.get(o),
            r = new Protocol_1.Aki.Protocol.zR_;
        r.urh = t, r.K7n = a, r.M1f = o, r.srh = e, n.zR_.push(r)
    }
    static hrh(t, n, e, a, o) {
        var r, i, o = InputSettingsController.I_f.get(o),
            g = new Protocol_1.Aki.Protocol.JR_;
        g.crh = t, g.K7n = a, g.M1f = o;
        for ([r, i] of e) {
            var s = Math.round(1e3 * i);
            g.vL_[r] = s
        }
        n.JR_.push(g)
    }
    static lrh(t, n, e, a, o) {
        var r, i, o = InputSettingsController.I_f.get(o),
            g = new Protocol_1.Aki.Protocol.EL_;
        g.urh = t, g.K7n = a, g.M1f = o;
        for ([r, i] of e) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        n.E1f.push(g)
    }
    static _rh(t, n, e, a, o) {
        var r, i, o = InputSettingsController.I_f.get(o),
            g = new Protocol_1.Aki.Protocol.IL_;
        g.crh = t, g.K7n = a, g.M1f = o;
        for ([r, i] of e) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        n.I1f.push(g)
    }
}
exports.InputSettingsController = InputSettingsController, (_a = InputSettingsController).I_f = new Map([
    [0, Protocol_1.Aki.Protocol.T1f.Proto_Normal],
    [1, Protocol_1.Aki.Protocol.T1f.Proto_Motorcycle]
]), InputSettingsController.Wvi = () => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "登录直接请求服务端输入数据"), _a.InputSettingRequest()
}, InputSettingsController.zih = t => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "服务端通知更新按键信息"), _a.RefreshInputSettingsFromProtoData(t.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingUpdateNotify)
}, InputSettingsController.Jih = t => {
    !t || !t.Zih || t.Zih.trh.length <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端没有数据，使用本地配置并同步给服务端"), _a.I1h(), Platform_1.Platform.IsMobilePlatform() || _a.InputSettingUpdateRequest(!ModelManager_1.ModelManager.LoginModel.IsNewAccount)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端有对应数据,使用服务端数据刷新本地输入数据"), _a.RefreshInputSettingsFromProtoData(t?.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingResponse))
}, InputSettingsController.erh = t => {
    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 21389)
};
//# sourceMappingURL=InputSettingsController.js.map