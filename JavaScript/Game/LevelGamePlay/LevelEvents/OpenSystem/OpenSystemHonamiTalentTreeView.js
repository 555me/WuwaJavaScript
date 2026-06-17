"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemHonamiTalentTreeView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiTalentTreeView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, n)
    {

        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("HonamiStoryTechnologyView")
    }
    GetViewName(e)
    {

        return "HonamiStoryTechnologyView"
    }
}
exports.OpenSystemHonamiTalentTreeView = OpenSystemHonamiTalentTreeView;
//# sourceMappingURL=OpenSystemHonamiTalentTreeView.js.map
