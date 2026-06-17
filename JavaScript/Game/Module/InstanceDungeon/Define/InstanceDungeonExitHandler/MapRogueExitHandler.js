"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueExitHandler = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class MapRogueExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return ControllerHolder_1.ControllerHolder.MapRogueController.CheckInMapRogueInstance()
    }
    HandleExit(e)
    {

        ControllerHolder_1.ControllerHolder.MapRogueController.OpenExploreEnd(!0)
    }
}
exports.MapRogueExitHandler = MapRogueExitHandler;
//# sourceMappingURL=MapRogueExitHandler.js.map
