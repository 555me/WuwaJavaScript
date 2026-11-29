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
class CombinationAxisHandle
{
    constructor()
    {
        this.Hde = void 0;
        this.PressMainKeyTimeStamp = 0;
        this.Jde = void 0;
        this.n$g = new Set;
        this.InCombinationAxis = !1;
        this.lmS = new Set;
        this.M7a = new Set
    }
    Clear()
    {
        this.Jde = void 0;
        this.lmS.clear()
    }
    GetBlockInputKeySet()
    {
        return this.lmS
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
        this.PressMainKeyTimeStamp = 0;
        this.lmS.clear()
    }
    Tick(t)
    {
        if (this.lmS.clear(), 0 < this.n$g.size) this.InCombinationAxis = !1;
        else if (this.Jde)
            if (this.Jde.size <= 0) this.InCombinationAxis = !1;
            else
            {
                let t = !1;
                var i = Global_1.Global.CharacterController;
                if (Info_1.Info.AxisInputOptimize)
                {
                    this.M7a.clear();
                    for (var [e, s] of this.Jde)
                    {
                        var n = InputSettings_1.InputSettings.GetUeKey(e);
                        r = i.GetInputAnalogKeyState(n);
                        for (const g of s)
                        {
                            var o;
                            a = g.GetAxisName();
                            a && !this.M7a.has(a) && (0 !== r && this.M7a.add(a); o = r * g.GetSourceAxisValue(e); this._mS(g, a), Math.abs(o) > InputDistributeDefine_1.AXIS_TOLERANCE && (t = !0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(a, o))
                        }
                    }
                }
                else
                    for (var [h, u] of this.Jde)
                    {
                        var l = InputSettings_1.InputSettings.GetUeKey(h);
                        _ = i.GetInputAnalogKeyState(l);
                        for (const I of u)
                        {
                            var f = I.GetAxisName();
                            p = _ * I.GetSourceAxisValue(h);
                            this._mS(I, f), Math.abs(p) > InputDistributeDefine_1.AXIS_TOLERANCE && (t = !0), ControllerHolder_1.ControllerHolder.InputDistributeController.InputAxis(f, p)
                        }
                    }
                this.InCombinationAxis = t
            }
        else this.InCombinationAxis = !1
    }
    _mS(t, i)
    {
        if (i && ControllerHolder_1.ControllerHolder.InputDistributeController.IsAxisRespondable(i))
            for (const e of t.GetBlockInputKeySet()) this.lmS.add(e)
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
                for (const s of e)
                    if (InputSettingsManager_1.InputSettingsManager.IsCombinationAxis(this.Hde, s) && this.X4v(this.Hde, s)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("InputSettings", 10, "[Input]当前已经按下组合键Axis主键，现在按下了任意组合键Axis副键，不会执行副键自己的Axis输入", ["axisName", t], ["keyName", s]), !1
            }
        }
        return !0
    }
    X4v(t, i)
    {
        t = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByKeyName(t, i);
        if (t)
            for (const s of t)
            {
                var e = s.GetAxisName();
                if (e && ControllerHolder_1.ControllerHolder.InputDistributeController.HasAxisBind(e)) return !0
            }
        return !1
    }
}
exports.CombinationAxisHandle = CombinationAxisHandle;
//# sourceMappingURL=CombinationAxisHandle.js.map
