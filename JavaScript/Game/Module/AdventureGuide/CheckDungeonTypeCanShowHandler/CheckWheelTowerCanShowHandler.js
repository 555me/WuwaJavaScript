"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CheckWheelTowerCanShowHandler = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
CheckDungeonTypeCanShowHandlerBase_1 = require("./CheckDungeonTypeCanShowHandlerBase");
class CheckWheelTowerCanShowHandler extends CheckDungeonTypeCanShowHandlerBase_1.CheckDungeonTypeCanShowHandlerBase
{

    CheckCanShow()
    {

        var e = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        return !!(e && e.IsUnLock() && e.IsInCycle())
    }
}
exports.CheckWheelTowerCanShowHandler = CheckWheelTowerCanShowHandler;
//# sourceMappingURL=CheckWheelTowerCanShowHandler.js.map
