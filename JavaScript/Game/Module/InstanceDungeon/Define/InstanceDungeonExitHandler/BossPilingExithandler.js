"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BossPilingExitHandler = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class BossPilingExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling()
    }
    HandleExit(e)
    {

        ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.OpenPauseView()
    }
}
exports.BossPilingExitHandler = BossPilingExitHandler;
//# sourceMappingURL=BossPilingExithandler.js.map
