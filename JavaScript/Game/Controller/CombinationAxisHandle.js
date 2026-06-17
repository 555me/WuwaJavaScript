"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CombinationAxisHandle = void 0;
const Info_1 = require("../../Core/Common/Info");
Log_1 = require("../../Core/Common/Log");
TimeUtil_1 = require("../Common/TimeUtil");
Global_1 = require("../Global");
InputSettings_1 = require("../InputSettings/InputSettings");
InputSettingsManager_1 = require("../InputSettings/InputSettingsManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
InputDistributeDefine_1 = require("../Ui/InputDistribute/InputDistributeDefine");
InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine");
class CombinationAxisHandle
{

    constructor()
    {

        this.Hde = void 0;
        this.PressMainKeyTimeStamp = 0;
        this.Jde = void 0;
        this.n$g = new Set;
        this.InCombinationAxis = !1;
        this.M7a = new Set
    }
    Clear()
    {

        this.Jde = void 0
    }
    PressAnyKey(t)
    {

        this.Hde ? 0 < this.n$g.size && this.n$g.add(t) : InputSettingsManager_1.InputSettingsManager.IsCombinationAxisMainKey(t) ? this.Xde(t) : this.n$g.add(t)
    }
    ReleaseAnyKey(t)
    {

        this.Hde === t ? this.Yde() : this.n$g.delete(t)
    }
    Xde(t)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("InputSettings", 10, "[Input]按下组合Axis主键", ["MainKeyName", t]);
        this.Hde = t;
        this.PressMainKeyTimeStamp = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        this.Jde = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingMapByMainKeyName(t)
    }
    Yde()
    {

        for (const i of this.Jde.values())
            for (const e of i)
            {

                var t = e.GetAxisName();
                ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(t, 0)
            }
        this.Jde = void 0;
        this.Hde = void 0;
        this.PressMainKeyTimeStamp = 0
    }
    Tick(t)
    {

        if (0 < this.n$g.size) this.InCombinationAxis = !1;
        else if (this.Jde)
            if (this.Jde.size <= 0) this.InCombinationAxis = !1;
            else
            {

                let t = !1;
                var i = Global_1.Global.CharacterController;
                if (Info_1.Info.AxisInputOptimize)
                {

                    this.M7a.clear();
                    for (var [e, n] of this.Jde)
                    {

                        var s = InputSettings_1.InputSettings.GetUeKey(e);
                        r = i.GetInputAnalogKeyState(s);
                        for (const g of n)
                        {

                            var o;
                            a = g.GetAxisName();
                            a && !this.M7a.has(a) && (0 !== r && this.M7a.add(a); o = r * g.GetSourceAxisValue(e); t = t || Math.abs(o) > InputDistributeDefine_1.AXIS_TOLERANCE, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(a, o))
                        }
                    }
                }
                else
                    for (var [u, h] of this.Jde)
                    {

                        var p = InputSettings_1.InputSettings.GetUeKey(u);
                        _ = i.GetInputAnalogKeyState(p);
                        for (const I of h)
                        {

                            var l = I.GetAxisName();
                            f = _ * I.GetSourceAxisValue(u);
                            t = t || Math.abs(f) > InputDistributeDefine_1.AXIS_TOLERANCE, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(l, f)
                        }
                    }
                this.InCombinationAxis = t
            }
        else this.InCombinationAxis = !1
    }
    CheckCombinationAxis(t)
    {

        if (this.Hde && this.InCombinationAxis)
        {

            var i = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
            if (i)
            {

                var e = [];
                i.GetKeyNameList(e);
                for (const n of e)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAxis(this.Hde, n) && (!this.Du0(this.Hde, n) || this.Bu0(this.Hde, n))) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键Axis主键，现在按下了任意组合键Axis副键，不会执行副键自己的Axis输入", ["axisName", t], ["keyName", n]), !1
            }
        }
        return !0
    }
    Bu0(t, i)
    {

        t = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByKeyName(t, i);
        if (t)
            for (const n of t)
            {

                var e = n.GetAxisName();
                if (e && ControllerHolder_1.ControllerHolder.InputDistributeController.HasAxisBind(e)) return !0
            }
        return !1
    }
    Du0(t, i)
    {

        t = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByKeyName(t, i);
        if (t)
            for (const e of t)
                if (e.GetAxisName() === InputMappingsDefine_1.axisMappings.UiLookInOut) return !0;
        return !1
    }
}
exports.CombinationAxisHandle = CombinationAxisHandle;
//# sourceMappingURL=CombinationAxisHandle.js.map
