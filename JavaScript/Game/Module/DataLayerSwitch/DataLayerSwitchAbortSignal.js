"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DataLayerSwitchAbortSignal = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
class DataLayerSwitchAbortSignal
{
    get Aborted()
    {
        return ModelManager_1.ModelManager.GameModeModel?.SwitchDataLayerContext.DataLayerSwitchAborted ?? !1
    }
    get Promise()
    {
        return ModelManager_1.ModelManager.GameModeModel?.SwitchDataLayerContext.DataLayerSwitchAbortPromise?.Promise
    }
    Abort()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("World", 40, "DataLayerSwitchAbortSignal:Abort"), ModelManager_1.ModelManager.GameModeModel?.SwitchDataLayerContext.AbortDataLayerSwitch()
    }
}
exports.DataLayerSwitchAbortSignal = DataLayerSwitchAbortSignal;
//# sourceMappingURL=DataLayerSwitchAbortSignal.js.map
