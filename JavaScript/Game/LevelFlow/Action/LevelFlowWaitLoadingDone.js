"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowWaitLoadingDone = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowWaitLoadingDone extends LevelFlowActionBase_1.LevelFlowActionBase
{

    OnExecute()
    {

        ModelManager_1.ModelManager.LoadingModel.IsLoading || this.FinishExecute(!0)
    }
    OnTick(e)
    {

        ModelManager_1.ModelManager.LoadingModel.IsLoading || this.FinishExecute(!0)
    }
}
exports.LevelFlowWaitLoadingDone = LevelFlowWaitLoadingDone;
//# sourceMappingURL=LevelFlowWaitLoadingDone.js.map
