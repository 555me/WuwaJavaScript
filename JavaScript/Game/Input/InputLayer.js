"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputLayerUnit = exports.InputLayer = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
class InputLayer
{
    constructor()
    {
        this.UnitId = 0
    }
    Clear()
    {}
    GetLayerType()
    {
        return 0
    }
    GetBpInputComp(e, t)
    {}
    static GetSwallowCommand()
    {
        return InputLayer.SwallowCommand || (InputLayer.SwallowCommand = new UE.SInputCommand(11, 0, void 0)), InputLayer.SwallowCommand
    }
    HandlePress(e, t)
    {}
    HandleRelease(e, t)
    {}
    HandleHold(e, t)
    {}
    DispatchPressEvent(e, t)
    {
        return !1
    }
    DispatchReleaseEvent(e, t)
    {
        return !1
    }
    HandlePressEx(e, t; r = 0)
    {
        return this.HandlePress(e, t)
    }
    HandleReleaseEx(e, t; r = 0)
    {
        return this.HandleRelease(e, t)
    }
    HandleHoldEx(e, t; r = 0)
    {
        return this.HandleHold(e, t)
    }
    DispatchPressEventEx(e, t; r = 0)
    {
        return this.DispatchPressEvent(e, t)
    }
    DispatchReleaseEventEx(e, t; r = 0)
    {
        return this.DispatchReleaseEvent(e, t)
    }
    IsCheckHoldConfigTime(e)
    {
        return !0
    }
}(exports.InputLayer = InputLayer).IsTestMode = !1;
InputLayer.SwallowCommand = void 0;
class InputLayerUnit
{
    constructor()
    {
        this.LayerMap = new Map;
        this.Phh = []
    }
    Add(e)
    {
        var t = e.GetLayerType();
        r = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 68, "[InputLayerUnit]添加InputLayer", ["LayerType", t]); this.LayerMap.get(t));
        r && (r.Clear(), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Input", 68, "[InputLayerUnit]添加的InputLayer类型已存在", ["LayerType", t]);
        this.LayerMap.set(t, e);
        this.Sort()
    }
    Remove(e)
    {
        e = e.GetLayerType();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 68, "[InputLayerUnit]移除InputLayer", ["LayerType", e]);
        this.LayerMap.has(e) && (this.LayerMap.delete(e); this.Sort())
    }
    Sort()
    {
        this.Phh = [...this.LayerMap.values()];
        this.Phh.sort((e, t) => t.GetLayerType() - e.GetLayerType())
    }
    Clear()
    {
        for (const e of this.LayerMap.values()) e.Clear();
        this.LayerMap.clear()
    }
    GetLayerList()
    {
        return this.Phh
    }
}
exports.InputLayerUnit = InputLayerUnit;
//# sourceMappingURL=InputLayer.js.map
