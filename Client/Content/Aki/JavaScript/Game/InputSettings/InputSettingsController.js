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
    InputSettings_1 = require("./InputSettings"),
    InputSettingsManager_1 = require("./InputSettingsManager"),
    LanguageKeyTransUtils_1 = require("./LanguageKeyTrans/LanguageKeyTransUtils");
class InputSettingsController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return Net_1.Net.Register(27225, InputSettingsController.zih), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(27225), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), !0
    }
    static I1h() {
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1), ModelManager_1.ModelManager.LoginModel.IsNewAccount ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "新号没有输入数据，还原至配置表配置"), InputSettingsManager_1.InputSettingsManager.ResetDefaultInputKey()) : Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "老号没有输入数据，默认本地存储按键"), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1)
    }
    static InputSettingRequest() {
        var t = new Protocol_1.Aki.Protocol.jf_;
        Net_1.Net.Call(20959, Protocol_1.Aki.Protocol.jf_.create(t), this.Jih)
    }
    static InputSettingUpdateRequest(t) {
        var e = new Protocol_1.Aki.Protocol.$f_;
        e.Zih = this.Ttl(t), Net_1.Net.Call(29543, Protocol_1.Aki.Protocol.$f_.create(e), this.erh)
    }
    static nlf(t) {
        for (var [e, n] of this.slf)
            if (n === t) return e;
        return 0
    }
    static aY1() {
        for (const u of KeySettingAll_1.configKeySettingAll.GetConfigList()) {
            var t = u.ConnectedKeySettingIdList;
            if (!(t.length <= 0))
                for (const p of t) {
                    var e = KeySettingById_1.configKeySettingById.GetConfig(p),
                        n = u.ActionOrAxisName,
                        o = InputSettingsManager_1.InputSettingsManager.GetActionBinding(n),
                        a = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(n),
                        r = e.ActionOrAxisName,
                        i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(r),
                        g = [],
                        s = new Map,
                        _ = InputSettingsManager_1.InputSettingsManager.GetBindTypeByExclusiveType(u.ExclusiveType);
                    switch (u.InputControllerType) {
                        case 1:
                            o.GetPcKeyNameList(g), i?.SetKeyboardKeys(g, _), a?.GetPcKeyNameMap(s, _), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionKeyboardKeys(r, s, _);
                            break;
                        case 2:
                            o.GetGamepadKeyNameList(g), i?.SetGamepadKeys(g, _), a?.GetGamepadKeyNameMapByBindingType(s, _), InputSettingsManager_1.InputSettingsManager.SetOrAddCombinationActionGamepadKeys(r, s, _);
                            break;
                        default:
                            o.GetKeyNameList(g), i?.SetKeys(g, _)
                    }
                    e = [];
                    i?.GetKeyNameList(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "处理键位联动问题", ["ActionName", n], ["Type", u.InputControllerType], ["LinkActionName", r], ["KeyNames", g], ["after", e])
                }
        }
    }
    static RefreshInputSettingsFromProtoData(n) {
        if (!n || !n.trh || n.trh.length <= 0) Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[RefreshInputSettingsFromProtoData]服务端没有数据，使用本地配置"), this.I1h(), GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType);
        else {
            ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.AddChangeKeyReason(1);
            let t = "";
            let e = !1;
            for (const r of n.trh) {
                var o = r.irh,
                    a = (o === Protocol_1.Aki.Protocol.ZR_.Proto_Mouse && (t = InputSettingsManager_1.InputSettingsManager.DeviceLang, InputSettingsManager_1.InputSettingsManager.DeviceLang = r.grh), this.rrh(r.nhf, o)),
                    a = (e = e || a, this.orh(r.zR_, o)),
                    a = (e = e || a, this.nrh(r.JR_, o));
                e = e || a
            }
            this.aY1(), Platform_1.Platform.IsPcPlatform() && InputSettingsManager_1.InputSettingsManager.ChangeActionAndAxisPcKeys(t), ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.RemoveChangeKeyReason(1), e ? this.InputSettingUpdateRequest(!1) : GameSettingsUtils_1.GameSettingsUtils.RefreshViewRevertState(Info_1.Info.InputControllerMainType)
        }
    }
    static orh(t, e) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllActionKeys(!0), !1;
        var n = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let o = !1;
        for (const P of t) {
            var a = P.urh,
                r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(a);
            if (r) {
                var i = P.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.nlf(P.ohf));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (o = o || i < s, i < s) {
                            s = n?.GetActionMappingConfigByActionName(a);
                            if (!s) continue;
                            let t = [];
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetActionPcKeys(s);
                            var _ = InputSettingsController.nlf(P.ohf),
                                s = (r.SetKeyboardKeys(t, _), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(a));
                            if (s) {
                                var u, p, l = new Map;
                                s.GetPcKeyNameMap(l, _);
                                for ([u, p] of l) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(a, u, p, _)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", a], ["keyNameList", t])
                        } else {
                            s = P.srh, l = InputSettingsController.nlf(P.ohf);
                            r.SetKeyboardKeys(s, l), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", a], ["keyNameList", s])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (o = o || i < s, i < s) {
                            var S = n?.GetActionMappingConfigByActionName(a);
                            if (!S) continue;
                            var S = S.GamepadKeys,
                                I = InputSettingsController.nlf(P.ohf),
                                c = (r.SetGamepadKeys(S, I), InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(a));
                            if (c) {
                                var f, M, v = new Map;
                                c.GetGamepadKeyNameMapByBindingType(v, I);
                                for ([f, M] of v) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(a, f, M, I)
                            }
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", a], ["keyNameList", S])
                        } else {
                            var c = P.srh,
                                L = InputSettingsController.nlf(P.ohf);
                            if (r.SetGamepadKeys(c, L), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", a], ["keyNameList", c]), 0 < c.length && "Gamepad_Invalid" !== c[0]) {
                                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "Proto_InputSettingData服务器发现有单键配置,尝试删除本地组合键配置", ["actionName", a], ["keyNameList", c]);
                                v = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(a);
                                if (v) {
                                    var m, C, S = new Map;
                                    v.GetGamepadKeyNameMapByBindingType(S, L);
                                    for ([m, C] of S) InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(a, m, C, L)
                                }
                            }
                        }
                }
            }
        }
        return o
    }
    static nrh(t, e) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["axisMap", t]), InputSettingsManager_1.InputSettingsManager.RefreshAllAxisKeys(!0), !1;
        var n = ConfigManager_1.ConfigManager.InputSettingsConfig;
        let o = !1;
        for (const M of t) {
            var a = M.crh,
                r = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(a);
            if (r) {
                var i = M.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.nlf(M.ohf));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (o = o || i < s, i < s) {
                            s = n?.GetAxisMappingConfigByAxisName(a);
                            if (!s) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetAxisPcKeys(s);
                            s = InputSettingsController.nlf(M.ohf);
                            r.SetKeyboardKeys(t, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["axisName", a], ["keyboardKeyScaleMap", t])
                        } else {
                            var _ = new Map,
                                u = M.vL_;
                            for (const v of Object.keys(u)) {
                                var p = u[v];
                                _.set(v, p / 1e3)
                            }
                            s = InputSettingsController.nlf(M.ohf);
                            r.SetKeyboardKeys(_, s), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新键鼠输入按键", ["actionName", a], ["keyScaleMap", _])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (o = o || i < s, i < s) {
                            var l = n?.GetAxisMappingConfigByAxisName(a);
                            if (!l) continue;
                            var l = l.GamepadKeys,
                                S = InputSettingsController.nlf(M.ohf);
                            r.SetGamepadKeys(l, S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，手柄配置版本号大于服务端版本号，手柄使用默认配置", ["axisName", a], ["gamepadKeyScaleMap", l])
                        } else {
                            var I = new Map,
                                c = M.vL_;
                            for (const L of Object.keys(c)) {
                                var f = c[L];
                                I.set(L, f / 1e3)
                            }
                            S = InputSettingsController.nlf(M.ohf);
                            r.SetGamepadKeys(I, S), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Axis输入时，更新手柄输入按键", ["actionName", a], ["gamepadKeyScaleMap", I])
                        }
                }
            }
        }
        return o
    }
    static rrh(t, e) {
        if (!t || 0 === t.length) return Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，没有输入数据，还原至默认输入按键", ["actionData", t]), InputSettingsManager_1.InputSettingsManager.RefreshCombinationActionKeys(!0), !1;
        let n = !1;
        var o = ConfigManager_1.ConfigManager.InputSettingsConfig;
        for (const S of t) {
            var a = S.urh,
                r = InputSettingsManager_1.InputSettingsManager.TryGetCombinationActionBinding(a);
            if (r) {
                var i = S.K7n,
                    g = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(InputSettingsController.nlf(S.ohf));
                switch (e) {
                    case Protocol_1.Aki.Protocol.ZR_.Proto_Mouse:
                        var s = r.GetKeyboardVersion(g);
                        if (n = n || i < s, i < s) {
                            s = o?.GetCombinationActionConfigByActionName(a);
                            if (!s) continue;
                            let t = new Map;
                            t = InputSettingsManager_1.InputSettingsManager.CheckUseFrenchKeyboard ? s.FrancePcKeys : LanguageKeyTransUtils_1.LanguageKeyTransUtils.GetKeyTrans(InputSettingsManager_1.InputSettingsManager.CurrentDeviceLang).GetCombinationActionPcKeys(s);
                            s = InputSettingsController.nlf(S.ohf);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(a, t, s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新CombinationAction输入时，键鼠配置版本号大于服务端版本号，键鼠使用默认配置", ["actionName", a], ["keyboardKeys", t])
                        } else {
                            var _ = new Map;
                            for (const I of S.yL_) _.set(I.srh[0], I.srh[1]);
                            s = InputSettingsController.nlf(S.ohf);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionKeyboardKeys(a, _, s), r.SetKeyboardVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新键鼠输入按键", ["actionName", a], ["keyNameMap", _])
                        }
                        break;
                    case Protocol_1.Aki.Protocol.ZR_.uVn:
                        s = r.GetGamepadVersion(g);
                        if (n = n || i < s, i < s) {
                            var u = o?.GetCombinationActionConfigByActionName(a);
                            if (!u) continue;
                            var u = u.GamepadKeys,
                                p = InputSettingsController.nlf(S.ohf);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(a, u, p), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，手柄配置版本号大于服务端手柄版本号，手柄使用默认配置", ["actionName", a], ["gamepadKeys", u])
                        } else {
                            var l = new Map;
                            for (const c of S.yL_) l.set(c.srh[0], c.srh[1]);
                            p = InputSettingsController.nlf(S.ohf);
                            InputSettingsManager_1.InputSettingsManager.SetCombinationActionGamepadKeys(a, l, p), r.SetGamepadVersion(i, g), Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "从Proto_InputSettingData刷新Action输入时，更新手柄输入按键", ["actionName", a], ["keyNameMap", l])
                        }
                }
            }
        }
        return n
    }
    static Ttl(t) {
        var e = new Protocol_1.Aki.Protocol.Zih,
            n = new Protocol_1.Aki.Protocol.eA_,
            o = new Protocol_1.Aki.Protocol.eA_;
        return n.irh = Protocol_1.Aki.Protocol.ZR_.Proto_Mouse, n.grh = InputSettingsManager_1.InputSettingsManager.DeviceLang, o.irh = Protocol_1.Aki.Protocol.ZR_.uVn, InputSettingsController.alf(t, n, o), InputSettingsController.hlf(t, n, o), InputSettingsController.llf(t, n, o), InputSettingsController._lf(t, n, o), e.trh = [n, o], e
    }
    static alf(t, e, n) {
        var o, a;
        for ([o, a] of InputSettingsManager_1.InputSettingsManager.GetActionBindingMap()) {
            var r, i, g = new Map;
            a.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : a.GetKeyboardVersion(s);
                this.arh(o, e, i, s, r)
            }
            var _, u, g = new Map;
            a.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : a.GetGamepadVersion(p);
                this.arh(o, n, u, p, _)
            }
        }
    }
    static hlf(t, e, n) {
        var o, a;
        for ([o, a] of InputSettingsManager_1.InputSettingsManager.GetAxisBindingMap()) {
            var r, i, g = new Map;
            a.GetAllPcKeyScaleMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : a.GetKeyboardVersion(s);
                this.hrh(o, e, i, s, r)
            }
            var _, u, g = new Map;
            a.GetAllGamepadKeyScaleMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : a.GetGamepadVersion(p);
                this.hrh(o, n, u, p, _)
            }
        }
    }
    static llf(t, e, n) {
        var o, a;
        for ([o, a] of InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingMap()) {
            var r, i, g = new Map;
            a.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : a.GetKeyboardVersion(s);
                this.lrh(o, e, i, s, r)
            }
            var _, u, g = new Map;
            a.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : a.GetGamepadVersion(p);
                this.lrh(o, n, u, p, _)
            }
        }
    }
    static _lf(t, e, n) {
        var o, a;
        for ([o, a] of InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingMap()) {
            var r, i, g = new Map;
            a.GetAllPcKeyNameMap(g);
            for ([r, i] of g) {
                var s = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(r),
                    s = t ? 0 : a.GetKeyboardVersion(s);
                this._rh(o, e, i, s, r)
            }
            var _, u, g = new Map;
            a.GetAllGamepadKeyNameMap(g);
            for ([_, u] of g) {
                var p = InputSettingsManager_1.InputSettingsManager.GetExclusiveTypeByBindingType(_),
                    p = t ? 0 : a.GetGamepadVersion(p);
                this._rh(o, n, u, p, _)
            }
        }
    }
    static arh(t, e, n, o, a) {
        var a = InputSettingsController.slf.get(a),
            r = new Protocol_1.Aki.Protocol.zR_;
        r.urh = t, r.K7n = o, r.ohf = a, r.srh = n, e.zR_.push(r)
    }
    static hrh(t, e, n, o, a) {
        var r, i, a = InputSettingsController.slf.get(a),
            g = new Protocol_1.Aki.Protocol.JR_;
        g.crh = t, g.K7n = o, g.ohf = a;
        for ([r, i] of n) {
            var s = Math.round(1e3 * i);
            g.vL_[r] = s
        }
        e.JR_.push(g)
    }
    static lrh(t, e, n, o, a) {
        var r, i, a = InputSettingsController.slf.get(a),
            g = new Protocol_1.Aki.Protocol.EL_;
        g.urh = t, g.K7n = o, g.ohf = a;
        for ([r, i] of n) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        e.nhf.push(g)
    }
    static _rh(t, e, n, o, a) {
        var r, i, a = InputSettingsController.slf.get(a),
            g = new Protocol_1.Aki.Protocol.IL_;
        g.crh = t, g.K7n = o, g.ohf = a;
        for ([r, i] of n) {
            var s = new Protocol_1.Aki.Protocol.YR_;
            s.srh = [r, i], g.yL_.push(s)
        }
        e.shf.push(g)
    }
}
exports.InputSettingsController = InputSettingsController, (_a = InputSettingsController).slf = new Map([
    [0, Protocol_1.Aki.Protocol.ahf.Proto_Normal],
    [1, Protocol_1.Aki.Protocol.ahf.Proto_Motorcycle]
]), InputSettingsController.Wvi = () => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "登录直接请求服务端输入数据"), _a.InputSettingRequest()
}, InputSettingsController.zih = t => {
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "服务端通知更新按键信息"), _a.RefreshInputSettingsFromProtoData(t.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingUpdateNotify)
}, InputSettingsController.Jih = t => {
    !t || !t.Zih || t.Zih.trh.length <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端没有数据，使用本地配置并同步给服务端"), _a.I1h(), Platform_1.Platform.IsMobilePlatform() || _a.InputSettingUpdateRequest(!ModelManager_1.ModelManager.LoginModel.IsNewAccount)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "服务端有对应数据,使用服务端数据刷新本地输入数据"), _a.RefreshInputSettingsFromProtoData(t?.Zih), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputSettingResponse))
}, InputSettingsController.erh = t => {
    t && t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 26345)
};
//# sourceMappingURL=InputSettingsController.js.map