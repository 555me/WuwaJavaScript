"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryExitHandler = void 0;
const HonamiStoryController_1 = require("../../../HonamiStory/HonamiStoryController");
HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class HonamiStoryExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{

    Checker()
    {

        return HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()
    }
    HandleExit(e)
    {

        HonamiStoryController_1.HonamiStoryController.TryHonamiStoryInstLeave()
    }
}
exports.HonamiStoryExitHandler = HonamiStoryExitHandler;
//# sourceMappingURL=HonamiStoryExitHandler.js.map
