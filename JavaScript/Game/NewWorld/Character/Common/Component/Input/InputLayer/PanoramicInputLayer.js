"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PanoramicInputLayer = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
class PanoramicInputLayer extends InputLayer_1.InputLayer
{
    Init()
    {}
    GetLayerType()
    {
        return 12
    }
    HandleRelease(e, n)
    {
        if (e === InputEnums_1.EInputAction.锁定目标) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 46, "[环视] HandleRelease1 锁定目标 HandleRelease");
        PanoramicInputLayer.GetSwallowCommand()
    }
    HandlePress(e, n)
    {
        if (e === InputEnums_1.EInputAction.锁定目标) return ControllerHolder_1.ControllerHolder.PanoramicController.InteractPawn();
        PanoramicInputLayer.GetSwallowCommand()
    }
    HandleHold(e, n)
    {
        if (e === InputEnums_1.EInputAction.锁定目标) return PanoramicInputLayer.GetSwallowCommand()
    }
    DispatchPressEvent(e, n)
    {
        return e === InputEnums_1.EInputAction.锁定目标 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 68, "[环视] 忽略DispatchPressEvent事件", ["action", e]), !0)
    }
    DispatchReleaseEvent(e, n)
    {
        return e === InputEnums_1.EInputAction.锁定目标 && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 68, "[环视] 忽略DispatchReleaseEvent事件", ["action", e]), !0)
    }
}
exports.PanoramicInputLayer = PanoramicInputLayer;
//# sourceMappingURL=PanoramicInputLayer.js.map
