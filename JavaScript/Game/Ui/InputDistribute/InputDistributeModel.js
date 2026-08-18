"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputDistributeModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Game/Manager/ConfigManager");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
InputActionHandle_1 = require("./InputActionHandle");
InputAxisHandle_1 = require("./InputAxisHandle");
InputDistributeDefine_1 = require("./InputDistributeDefine");
InputDistributeDelay_1 = require("./InputDistributeDelay");
InputDistributeSetupDefine_1 = require("./InputDistributeSetupDefine");
InputDistributeTag_1 = require("./InputDistributeTag");
InputKeyHandle_1 = require("./InputKeyHandle");
InputTouchHandle_1 = require("./InputTouchHandle");
EMIT_EVENT_AXIS_DELTA = .05;
class InputDistributeModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Ymr = [];
        this.Z6a = [];
        this.Jmr = new Set;
        this.zmr = [];
        this.Zmr = new Map;
        this.edr = new Map;
        this.tdr = new Map;
        this.idr = new Map;
        this.odr = new Map;
        this.rdr = new Map;
        this.ndr = new Set;
        this.sdr = void 0;
        this.hdr = void 0;
        this.e8a = new Map;
        this.ldr = 0;
        this.cGC = !1;
        this.dGC = new Set
    }
    OnInit()
    {
        return this._dr();
        this.udr();
        this.cdr();
        this.mdr();
        this.ddr();
        this.Cdr();
        this.SetInputDistributeTag(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag), !0
    }
    OnClear()
    {
        this.ClearAllNotAllowFightInputViewNames();
        this.Zmr.clear();
        this.zmr.length = 0;
        for (const t of this.idr.values()) t.Reset();
        this.idr.clear();
        for (const i of this.odr.values()) i.Reset();
        this.odr.clear();
        for (const e of this.tdr.values()) e.Reset();
        return this.tdr.clear();
        this.e8a.clear(), !0
    }
    Cdr()
    {
        for (const i of InputDistributeSetupDefine_1.inputDistributeSetups)
        {
            var t = new i;
            this.zmr.push(t)
        }
    }
    RefreshInputDistributeTag()
    {
        for (const t of this.zmr)
            if (t.OnRefresh()) return
    }
    udr()
    {
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig();
        if (t)
            for (const i of t) this.gdr(i.ActionName, i.InputTag);
        t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationActionConfig();
        if (t)
            for (const e of t) this.gdr(e.ActionName, e.InputTag)
    }
    cdr()
    {
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllAxisMappingConfig();
        if (t)
            for (const i of t) this.fdr(i.AxisName, i.InputTag);
        t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllCombinationAxisConfig();
        if (t)
            for (const e of t) this.fdr(e.AxisName, e.InputTag)
    }
    mdr()
    {
        for (var [t, i] of InputDistributeDefine_1.touchTagMap) this.pdr(t, i)
    }
    ddr()
    {
        for (var [t, i] of InputDistributeDefine_1.keyTagMap) this.vdr(t, i)
    }
    IsActionInPress(t)
    {
        t = this.Mdr(t);
        return !!t && t.GetIsPress()
    }
    IsAxisInPress(t)
    {
        t = this.ydr(t);
        return !!t && 0 !== t.GetCacheAxisValue()
    }
    InputAction(i, e)
    {
        var t = this.Mdr(i);
        if (!t) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "输入Action时，没有对应的ActionHandle", ["actionName", i]), !1;
        var n = ModelManager_1.ModelManager.InputModel?.GetCurrentInputData();
        if (n && !n.CheckActionInAllowFightActionNameList(i, t)) return !1;
        if (t.SetIsPress(e), InputDistributeDelay_1.delayInput.includes(i))
        {
            let t = void 0;
            this.edr.has(i) ? t = this.edr.get(i) : (t = new InputDistributeDelay_1.InputDistributeDelay; this.edr.set(i, t)), t.CheckCondition(i, e) && t.StartDelay(ConfigManager_1.ConfigManager.LevelGamePlayConfig.InteractInputCacheTime, e)
        }
        if (this.HasActionLimitSet())
        {
            if (!this.IsActionInLimitSet(i)) return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GuideLimitActionInput, i, e), !1
        }
        else
        {
            n = t.GetInputDistributeTag();
            if (n && !this.IsTagMatchAnyCurrentInputTag(n)) return e || t.TryReleaseActionIfLimitInputDistributeTag(), t.InputActionIgnoreLimit(e), !1;
            if (!this.nNa(i, n)) return !1
        }
        return t.InputAction(e), t.InputActionIgnoreLimit(e), e ? this.sdr = i : this.sdr && (this.sdr = void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputChangeForCond), !0
    }
    nNa(t, i)
    {
        var i = this.GetInputDistributeTag(i);
        return !i || !(!i.MatchTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag) && !i.MatchTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag) && (i = ModelManager_1.ModelManager.UiNavigationModel) && i.CheckActionNameListInNavigation(t))
    }
    sNa(t, i)
    {
        var i = this.GetInputDistributeTag(i);
        return !i || !(!i.MatchTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag) && !i.MatchTag(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag) && (i = ModelManager_1.ModelManager.UiNavigationModel) && i.CheckAxisNameListInNavigation(t))
    }
    GetCurrentActionName()
    {
        return this.sdr
    }
    InputCacheAxisValue(t, i)
    {
        t = this.ydr(t);
        t && t.InputCacheAxisValue(i)
    }
    InputAxis(t, i; e = !1)
    {
        var n = this.ydr(t);
        if (n)
        {
            var s = ModelManager_1.ModelManager.InputModel?.GetCurrentInputData();
            if (!s || s.CheckAxisInAllowFightAxisNameList(t, n))
            {
                if (this.HasActionLimitSet())
                {
                    if (!this.IsActionInLimitSet(t)) return Info_1.Info.AxisInputOptimize && (0 !== n.GetCacheAxisValue() || e) ? (n.InputAxis(0), void n.InputAxisIgnoreLimit(0)) : void n.InputAxisIgnoreLimit(i)
                }
                else
                {
                    s = n.GetInputDistributeTag();
                    if (s && !this.IsTagMatchAnyCurrentInputTag(s)) return Info_1.Info.AxisInputOptimize && (0 !== n.GetCacheAxisValue() || e) ? (n.InputAxis(0), void n.InputAxisIgnoreLimit(0)) : void n.InputAxisIgnoreLimit(i);
                    if (!this.sNa(t, s)) return Info_1.Info.AxisInputOptimize && (0 !== n.GetCacheAxisValue() || e) ? (n.InputAxis(0), void n.InputAxisIgnoreLimit(0)) : void n.InputAxisIgnoreLimit(i)
                }
                n.InputAxis(i), n.InputAxisIgnoreLimit(i);
                this.Idr(t, i), 0 < Math.abs(i) ? this.hdr = t : this.hdr && (this.hdr = void 0)
            }
        }
    }
    Idr(t, i)
    {
        this.sdr !== t && (this.ldr = 0), Math.abs(i) && Math.abs(i - this.ldr) > EMIT_EVENT_AXIS_DELTA && (this.sdr = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputChangeForCond); this.ldr = i)
    }
    GetCurrentAxisName()
    {
        return this.hdr
    }
    InputTouch(t, i)
    {
        var e;
        n = this.Tdr(t);
        n ? (e = n.GetInputDistributeTag()) && !this.IsTagMatchAnyCurrentInputTag(e) || n.InputTouch(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "输入Action时，没有对应的ActionHandle", ["touchId", t])
    }
    BindAction(t, i)
    {
        var e = this.Mdr(t);
        e ? e.BindAction(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Action回调时，没有对应的ActionHandle", ["actionName", t])
    }
    ExecuteDelayInputAction(t)
    {
        var i = this.Mdr(t);
        i && this.edr.has(t) && this.edr.get(t).IsInputActive(!1) && i.InputAction(!1)
    }
    BindActions(t, i)
    {
        for (const e of t) this.BindAction(e, i)
    }
    UnBindAction(t, i)
    {
        var e = this.Mdr(t);
        e ? e.UnBindAction(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Action回调时，没有对应的ActionHandle", ["actionName", t])
    }
    UnBindActions(t, i)
    {
        for (const e of t) this.UnBindAction(e, i)
    }
    BindActionIgnoreLimit(t, i)
    {
        var e = this.Mdr(t);
        e ? e.BindActionIgnoreLimit(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Action回调时，没有对应的ActionHandle", ["actionName", t])
    }
    UnBindActionIgnoreLimit(t, i)
    {
        var e = this.Mdr(t);
        e ? e.UnBindActionIgnoreLimit(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Action回调时，没有对应的ActionHandle", ["actionName", t])
    }
    PreventIgnoredActionRelease(t, i)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 97, "PreventIgnoredActionRelease", ["", t]), t ? this.dGC.add(i) : this.dGC.delete(i);
        this.cGC = 0 < this.dGC.size
    }
    IsPreventIgnoredAction(t)
    {
        return !!this.cGC && !!(t = this.Mdr(t)) && t.HasIgnoreLimit()
    }
    gdr(t, i)
    {
        var e = this.idr.get(t);
        return e || (e = new InputActionHandle_1.InputActionHandle(i, t); this.idr.set(t, e)), e
    }
    Mdr(t)
    {
        return this.idr.get(t)
    }
    BindAxis(t, i)
    {
        var e = this.ydr(t);
        e ? e.BindAxis(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Axis回调时，没有对应的ActionHandle", ["axisName", t])
    }
    BindAxes(t, i)
    {
        for (const e of t) this.BindAxis(e, i)
    }
    GetAxisValue(t)
    {
        t = this.ydr(t);
        return t ? t.GetCacheAxisValue() : 0
    }
    UnBindAxis(t, i)
    {
        var e = this.ydr(t);
        e ? e.UnBindAxis(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Action回调时，没有对应的ActionHandle", ["axisName", t])
    }
    UnBindAxes(t, i)
    {
        for (const e of t) this.UnBindAxis(e, i)
    }
    BindAxisIgnoreLimit(t, i)
    {
        var e = this.ydr(t);
        e ? e.BindAxisIgnoreLimit(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Axis回调时，没有对应的ActionHandle", ["axisName", t])
    }
    UnBindAxisIgnoreLimit(t, i)
    {
        var e = this.ydr(t);
        e ? e.UnBindAxisIgnoreLimit(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Axis回调时，没有对应的ActionHandle", ["axisName", t])
    }
    BindTouch(t, i)
    {
        var e = this.Tdr(t);
        e ? e.BindTouch(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Touch回调时，没有对应的ActionHandle", ["axisName", t])
    }
    BindTouches(t, i)
    {
        for (const e of t) this.BindTouch(e, i)
    }
    UnBindTouch(t, i)
    {
        var e = this.Tdr(t);
        e ? e.UnBindTouch(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Touch回调时，没有对应的ActionHandle", ["axisName", t])
    }
    UnBindTouches(t, i)
    {
        for (const e of t) this.UnBindTouch(e, i)
    }
    fdr(t, i)
    {
        var e = this.odr.get(t);
        return e || (e = new InputAxisHandle_1.InputAxisHandle(i, t); this.odr.set(t, e)), e
    }
    ydr(t)
    {
        return this.odr.get(t)
    }
    HasAxisBind(t)
    {
        return this.ydr(t)?.HasCallback() ?? !1
    }
    HasActionBind(t)
    {
        return this.Mdr(t)?.HasCallback() ?? !1
    }
    IsActionRespondable(t)
    {
        var i;
        e = this.Mdr(t);
        return !(!e || (i = ModelManager_1.ModelManager.InputModel?.GetCurrentInputData()) && !i.CheckActionInAllowFightActionNameList(t, e)) && ((i = e.GetInputDistributeTag()) && !this.IsTagMatchAnyCurrentInputTag(i) ? e.HasIgnoreLimit() : !!this.nNa(t, i))
    }
    IsAxisRespondable(t)
    {
        var t = this.ydr(t);
        return !!t?.HasCallback() && (!(t = t.GetInputDistributeTag()) || this.IsTagMatchAnyCurrentInputTag(t))
    }
    pdr(t, i)
    {
        i = new InputTouchHandle_1.InputTouchHandle(i, t.toString());
        return this.rdr.set(t, i), i
    }
    Tdr(t)
    {
        return this.rdr.get(t)
    }
    vdr(t, i)
    {
        i = new InputKeyHandle_1.InputKeyHandle(i, t);
        return this.tdr.set(t, i), i
    }
    Ldr(t)
    {
        return this.tdr.get(t)
    }
    BindKey(t, i)
    {
        var e = this.Ldr(t);
        e ? e.BindAction(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "绑定Key回调时，没有对应的KeyHandle", ["keyName", t])
    }
    UnBindKey(t, i)
    {
        var e = this.Ldr(t);
        e ? e.UnBindAction(i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 10, "取消绑定Key回调时，没有对应的KeyHandle", ["keyName", t])
    }
    InputKey(t, i)
    {
        var e;
        t = this.Ldr(t);
        !t || (e = t.GetInputDistributeTag()) && !this.IsTagMatchAnyCurrentInputTag(e) || t.InputKey(i)
    }
    HasAnyNotAllowFightInputViewIsOpen()
    {
        return 0 < this.ndr.size
    }
    HasNotAllowFightInputViewIsOpen(t)
    {
        return this.ndr.has(t)
    }
    AddNotAllowFightInputViewName(t)
    {
        this.ndr.add(t)
    }
    RemoveNotAllowFightInputViewName(t)
    {
        this.ndr.delete(t)
    }
    ClearAllNotAllowFightInputViewNames()
    {
        this.ndr.clear()
    }
    GetNotAllowFightInputViewNameSet()
    {
        return this.ndr
    }
    _dr()
    {
        for (const e of InputDistributeDefine_1.initializeInputDistributeTagDefine)
        {
            var t = e.Tag;
            i = e.ParentTag;
            i = this.GetInputDistributeTag(i);
            this.Ddr(t, i)
        }
    }
    Ddr(t, i)
    {
        i = new InputDistributeTag_1.InputDistributeTag(t, i);
        return this.Zmr.set(t, i), i
    }
    GetInputDistributeTag(t)
    {
        return this.Zmr.get(t)
    }
    MatchTag(t, i; e = !1)
    {
        t = this.GetInputDistributeTag(t);
        return !!i && t.MatchTag(i.TagName, e)
    }
    IsTagMatchAnyCurrentInputTag(t; i = !1)
    {
        return this.IsTagMatchAnyInputDistributeTags(t; this.Ymr, i)
    }
    IsAnyInputDistributeTagsMatchTag(t, i; e = !1)
    {
        for (const n of t)
            if (n.MatchTag(i, e)) return !0;
        return !1
    }
    IsTagMatchAnyInputDistributeTags(t, i; e = !1)
    {
        var n = this.GetInputDistributeTag(t);
        for (const s of i)
            if (n.MatchTag(s.TagName, e)) return !0;
        return !1
    }
    IsTagMatchInputDistributeTags(t, i; e = !1)
    {
        var n = this.GetInputDistributeTag(t);
        for (const s of i)
            if (n.MatchTag(s, e)) return !0;
        return !1
    }
    AddToLimitInputDistributeActions(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]设置输入分发限制Action", ["actionName", t]);
        this.Jmr.add(t)
    }
    ClearLimitInputDistributeActions()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]清除输入分发限制Action");
        this.Jmr.clear()
    }
    HasActionLimitSet()
    {
        return 0 < this.Jmr.size
    }
    IsActionInLimitSet(t)
    {
        return this.Jmr.has(t)
    }
    AddInputDistributeTag(t)
    {
        this.Rdr(t) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]添加输入分发Tag", ["tagName", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.Ymr); this.xMe())
    }
    Rdr(t)
    {
        t = this.GetInputDistributeTag(t);
        return !!t && (this.Ymr.push(t), !0)
    }
    SetInputDistributeTag(t)
    {
        var i = this.GetInputDistributeTag(t);
        i && (this.Ymr = [i], Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]设置输入分发Tag", ["tagName", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.Ymr); this.xMe())
    }
    SetInputDistributeTags(t)
    {
        this.ClearInputDistributeTag();
        for (const i of t) this.Rdr(i);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 10, "[InputDistribute]设置输入分发Tag", ["tagNames", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInputDistributeTagChanged; this.Ymr);
        this.xMe()
    }
    RemoveInputDistributeTag(t; i = !1)
    {
        var e = this.GetInputDistributeTag(t);
        if (e)
            if (i)
            {
                var n = [];
                for (const r of this.Ymr) r.MatchTag(e.TagName) && n.push(r);
                for (const o of n)
                {
                    var s = this.Ymr.indexOf(o);
                    s < 0 || this.Ymr.splice(s, 1)
                }
            }
        else
        {
            t = this.Ymr.indexOf(e);
            t < 0 || this.Ymr.splice(t, 1)
        }
    }
    ClearInputDistributeTag()
    {
        this.Ymr.length = 0
    }
    xMe()
    {
        for (const n of this.e8a.keys())
        {
            var t = this.e8a.get(n);
            if (!t || 0 === t.size) return;
            var i = this.IsTagMatchAnyInputDistributeTags(n; this.Z6a);
            e = this.IsTagMatchAnyInputDistributeTags(n; this.Ymr);
            i !== e && this.t8a(t, n, e)
        }
        this.Z6a = [...this.Ymr]
    }
    t8a(t, i, e)
    {
        for (const n of t) try
        {
            n(i, e)
        }
        catch (t)
        {
            t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Input", 38, "[InputDistribute]Tag事件回调执行异常", t, ["tag", i], ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Input", 38, "[InputDistribute]Tag事件回调执行异常", ["tag", i], ["error", t])
        }
    }
    AddInputDistributeTagChangedListener(i, e)
    {
        if (i && e)
        {
            let t = this.e8a.get(i);
            t || this.e8a.set(i; t = new Set), t.has(e) || t.add(e)
        }
    }
    RemoveInputDistributeTagChangedListener(t, i)
    {
        var e = this.e8a.get(t);
        e && (e.delete(i); 0 === e.size) && this.e8a.delete(t)
    }
    IsAllowFightInput()
    {
        return this.IsAnyInputDistributeTagsMatchTag(this.Ymr, InputDistributeDefine_1.inputDistributeTagDefine.FightInputRootTag)
    }
    IsAllowFightMoveInput()
    {
        return this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag; this.Ymr)
    }
    IsAllowFightActionInput()
    {
        return this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInputTag; this.Ymr)
    }
    IsAllowFightCameraRotationInput()
    {
        return this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraRotationTag; this.Ymr)
    }
    IsAllowFightCameraZoomInput()
    {
        return this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput.CameraZoomTag; this.Ymr)
    }
    IsAllowHeadRotation()
    {
        return this.IsAllowFightInput() || this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag; this.Ymr)
    }
    IsAllowUiInput()
    {
        return this.IsTagMatchAnyInputDistributeTags(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag; this.Ymr)
    }
    GetActionInputDistributeTagName(t)
    {
        t = this.Mdr(t);
        if (t) return t.GetInputDistributeTag()
    }
    GetAxisInputDistributeTagName(t)
    {
        t = this.ydr(t);
        if (t) return t.GetInputDistributeTag()
    }
}
exports.InputDistributeModel = InputDistributeModel;
//# sourceMappingURL=InputDistributeModel.js.map
