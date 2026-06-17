"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemHonamiChooseLevelView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiChooseLevelView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, s)
    {

        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("HonamiStoryLevelInfoView")
    }
    GetViewName(e)
    {

        return "HonamiStoryLevelInfoView"
    }
}
exports.OpenSystemHonamiChooseLevelView = OpenSystemHonamiChooseLevelView;
//# sourceMappingURL=OpenSystemHonamiChooseLevelView.js.map
