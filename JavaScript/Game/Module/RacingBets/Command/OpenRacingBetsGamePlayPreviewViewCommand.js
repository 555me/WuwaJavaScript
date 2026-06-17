"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenRacingBetsGamePlayPreviewViewCommand = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
UiSceneDangoActorManager_1 = require("../../UiComponent/UiSceneDangoActorManager");
RacingBetsCommandBase_1 = require("./RacingBetsCommandBase");
class OpenRacingBetsGamePlayPreviewViewCommand extends RacingBetsCommandBase_1.RacingBetsCommandBase
{

    constructor()
    {

        super(...arguments);
        this.CommandType = 52;
        this.U8i = !1
    }
    Init(e = !1)
    {

        this.U8i = e
    }
    async OnExecute()
    {

        await UiManager_1.UiManager.OpenViewAsync("RacingBetsGamePlayPreviewView"; this.U8i), UiSceneDangoActorManager_1.UiSceneDangoActorManager.SetAllActorVisible(!1)
    }
    LogInfo()
    {

        return "RacingBetsGamePlayPreviewView"
    }
}
exports.OpenRacingBetsGamePlayPreviewViewCommand = OpenRacingBetsGamePlayPreviewViewCommand;
//# sourceMappingURL=OpenRacingBetsGamePlayPreviewViewCommand.js.map
