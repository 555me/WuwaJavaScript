"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemSpringFestivalBrochureView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemSpringFestivalBrochureView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, r)
    {

        return await UiManager_1.UiManager.OpenViewAsync("Spring26BrochureView"), !0
    }
    GetViewName(e)
    {

        return "Spring26BrochureView"
    }
}
exports.OpenSystemSpringFestivalBrochureView = OpenSystemSpringFestivalBrochureView;
//# sourceMappingURL=OpenSystemSpringFestivalBrochureView.js.map
