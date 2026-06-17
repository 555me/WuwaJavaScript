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
InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine");
class CombinationActionHandle
{

    constructor()
    {

        this.Hde = void 0;
        this.jde = void 0;
        this.Wde = 0;
        this.Kde = void 0
    }
    Clear()
    {

        this.Kde = void 0
    }
    PressAnyKey(t)
    {

        if (this.Hde)
        {

            var i = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(this.Hde, t);
            if (!i || i.size <= 0) return;
            var n = [];
            for (const e of i.values()) e.HasCombinationAction(this.Hde, t) && n.push(e);
            return n.length <= 0 ? void 0 : (this.jde && this.jde !== t && this.ReleaseAnyKey(this.jde); this.jde = t, void this.Qde(n))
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
        this.jde = void 0
    }
    Qde(t)
    {

        for (const e of this.Kde = t)
        {

            var i = e.GetActionName();
            n = e.GetSecondaryKeyValidTime();
            if (0 < n)
                if (TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.Wde > n)
                {

                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当按下主键超过此时间没有按下副键时，再按下副键不会广播副键的按下和抬起", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde], ["ActionName", i], ["secondaryKeyValidTime", n]);
                    continue
                } Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]按下组合Action", ["MainKeyName";
this.Hde], ["SecondaryKeyName";
this.jde], ["ActionName", i]), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(i, !0)
        }
    }
    $de()
    {

        if (this.Kde)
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
    CheckCombinationAction(t)
    {

        if (this.Hde)
        {

            var i = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t);
            n = i.GetActionMappingConfig();
            if (!n || !n.IsIdleAction)
            {

                n = [];
                i.GetKeyNameList(n);
                for (const e of n)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAction(this.Hde, e) && (!this.Du0(this.Hde, e) || this.xu0(this.Hde, e))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键主键，现在按下了任意组合键副键，不会执行副键自己的Action输入", ["actionName", t], ["keyName", e]), !1
            }
        }
        return !0
    }
    xu0(t, i)
    {

        t = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(t, i);
        if (t)
            for (const e of t.values())
            {

                var n = e.GetActionName();
                if (n && ControllerHolder_1.ControllerHolder.InputDistributeController.HasActionBind(n)) return !0
            }
        return !1
    }
    Du0(t, i)
    {

        t = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByKeyName(t, i);
        if (t)
            for (const n of t.values())
                if (n.GetActionName() === InputMappingsDefine_1.axisMappings.UiLookInOut) return !0;
        return !1
    }
    CheckCombinationActionByAxisName(t)
    {

        if (this.Hde)
        {

            var i = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
            if (i)
            {

                var n = [];
                i.GetKeyNameList(n);
                for (const e of n)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAction(this.Hde, e) && (!this.Du0(this.Hde, e) || this.xu0(this.Hde, e))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键主键，现在按下了任意组合键副键，不会执行副键自己的Action输入", ["axisName", t], ["keyName", e]), !1
            }
        }
        return !0
    }
}
exports.CombinationActionHandle = CombinationActionHandle;
//# sourceMappingURL=CombinationActionHandle.js.map
