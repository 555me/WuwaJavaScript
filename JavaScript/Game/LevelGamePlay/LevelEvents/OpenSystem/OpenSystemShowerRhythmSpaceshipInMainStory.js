"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemShowerRhythmSpaceshipInMainStory = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemShowerRhythmSpaceshipInMainStory extends OpenSystemBase_1.OpenSystemBase
{

    GetViewName(e, t)
    {

        return "RhythmShipChoseLevelView"
    }
    async ExecuteOpenView(e, t)
    {

        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("RhythmShipChoseLevelView",
        {

            OpenShowType: 2
        })
    }
}
exports.OpenSystemShowerRhythmSpaceshipInMainStory = OpenSystemShowerRhythmSpaceshipInMainStory;
//# sourceMappingURL=OpenSystemShowerRhythmSpaceshipInMainStory.js.map
