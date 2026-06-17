"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemChangeWeaponExhibitView = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemChangeWeaponExhibitView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, i)
    {

        e = {

            TargetWeaponExhibitEntities: e.TargetWeaponExhibitEntities
        };
        return await UiManager_1.UiManager.OpenViewAsync("Spring26WeaponExhibitView", e), !0
    }
    GetViewName(e)
    {

        return "Spring26WeaponExhibitView"
    }
}
exports.OpenSystemChangeWeaponExhibitView = OpenSystemChangeWeaponExhibitView;
//# sourceMappingURL=OpenSystemChangeWeaponExhibitView.js.map
