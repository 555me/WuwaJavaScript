"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemHonamiInventoryView = void 0;
const HonamiStoryController_1 = require("../../../Module/HonamiStory/HonamiStoryController");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemHonamiInventoryView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, o)
    {

        return HonamiStoryController_1.HonamiStoryController.OpenHonamiStoryBag()
    }
    GetViewName(e)
    {

        return "HonamiStoryBackpackView"
    }
}
exports.OpenSystemHonamiInventoryView = OpenSystemHonamiInventoryView;
//# sourceMappingURL=OpenSystemHonamiInventoryView.js.map
