"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CombinationActionHandle = void 0;
const Log_1 = require("../../Core/Common/Log");
TimeUtil_1 = require("../Common/TimeUtil");
InputSettingsManager_1 = require("../InputSettings/InputSettingsManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
UiManager_1 = require("../Ui/UiManager");
class CombinationActionHandle
{
    constructor()
    {
        this.Hde = void 0;
        this.jde = void 0;
        this.Wde = 0;
        this.Kde = void 0;
        this.c_S = new Set
    }
    Clear()
    {
        this.Kde = void 0;
        this.c_S.clear()
    }
    GetBlockInputKeySet()
    {
        return this.c_S
    }
    PressAnyKey(t)
    {
        if (this.Hde)
        {
            var i = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(this.Hde, t);
            if (!i || i.size <= 0) return;
            var e = [];
            for (const n of i.values()) n.HasCombinationAction(this.Hde, t) && e.push(n);
            return e.length <= 0 ? void 0 : (this.jde && this.jde !== t && this.ReleaseAnyKey(this.jde); this.jde = t, void this.Qde(e))
        }
        InputSettingsManager_1.InputSettingsManager.IsCombinationActionMainKey(t) && this.Xde(t)
    }
    ReleaseAnyKey(t)
    {
        this.jde === t && this.Kde ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]先抬起组合键副键,广播Action抬起", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde]); this.$de(); this.jde = void 0) : this.Hde === t && this.Yde()
    }
    Xde(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[Input]按下组合Action主键", ["MainKeyName", t]);
        this.Hde = t;
        this.Wde = TimeUtil_1.TimeUtil.GetServerTimeStamp()
    }
    Yde()
    {
        this.jde && this.Kde && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]先抬起组合主副键,若副键还没抬起，则也会广播Action抬起", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde]); this.$de()), Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[Input]抬起组合Action主键", ["MainKeyName";
this.Hde]);
        this.Kde = void 0;
        this.Hde = void 0;
        this.Wde = 0;
        this.jde = void 0;
        this.c_S.clear()
    }
    Qde(t)
    {
        for (const n of this.Kde = t)
        {
            var i = n.GetActionName();
            e = n.GetSecondaryKeyValidTime();
            if (0 < e)
                if (TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.Wde > e)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当按下主键超过此时间没有按下副键时，再按下副键不会广播副键的按下和抬起", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde], ["ActionName", i], ["secondaryKeyValidTime", e]);
                    continue
                } Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]按下组合Action", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde], ["ActionName", i]);
            for (const o of n.GetBlockInputKeySet()) this.c_S.add(o);
            ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(i, !0)
        }
    }
    $de()
    {
        if (this.Kde)
        {
            this.c_S.clear();
            for (const i of this.Kde)
            {
                var t = i.GetActionName();
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]抬起组合Action", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde], ["ActionName", t]);
                try
                {
                    ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(t, !1)
                }
                catch (t)
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("InputSettings", 10, "抬起组合Action时出现异常")
                }
            }
        }
    }
    CheckCombinationAction(t)
    {
        if (this.Hde)
        {
            var i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t);
            e = i.GetActionMappingConfig();
            if (!e || !e.IsIdleAction)
            {
                var e = [];
                n = (i.GetKeyNameList(e), UiManager_1.UiManager.IsViewOpen("ChineseZitherView"));
                for (const o of e)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAction(this.Hde, o) && (!n || this.dES(this.Hde, o))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键主键，现在按下了任意组合键副键，不会执行副键自己的Action输入", ["actionName", t], ["keyName", o]), !1
            }
        }
        return !0
    }
    dES(t, i)
    {
        var e = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(t, i);
        if (e)
            for (const o of e.values())
                if (o.HasCombinationAction(t, i))
                {
                    var n = o.GetActionName();
                    if (n && ControllerHolder_1.ControllerHolder.InputDistributeController.IsActionRespondable(n)) return !0
                } return !1
    }
    Q4v(t, i)
    {
        t = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(t, i);
        if (t)
            for (const n of t.values())
            {
                var e = n.GetActionName();
                if (e && ControllerHolder_1.ControllerHolder.InputDistributeController.HasActionBind(e)) return !0
            }
        return !1
    }
    CheckCombinationActionByAxisName(t)
    {
        if (this.Hde)
        {
            var i = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
            if (i)
            {
                var e = [];
                i.GetKeyNameList(e);
                for (const n of e)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAction(this.Hde, n) && this.Q4v(this.Hde, n)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键主键，现在按下了任意组合键副键，不会执行副键自己的Action输入", ["axisName", t], ["keyName", n]), !1
            }
        }
        return !0
    }
}
exports.CombinationActionHandle = CombinationActionHandle;
//# sourceMappingURL=CombinationActionHandle.js.map
