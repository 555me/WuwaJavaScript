"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiManager_1 = require("../../../../Ui/UiManager");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class RoverlikeExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{
    Checker()
    {
        return ControllerHolder_1.ControllerHolder.RoverlikeController.CheckInRoverlike()
    }
    HandleExit(e)
    {
        UiManager_1.UiManager.OpenView("RoverlikePauseView")
    }
}
exports.RoverlikeExitHandler = RoverlikeExitHandler;
//# sourceMappingURL=RoverlikeExitHandler.js.map
