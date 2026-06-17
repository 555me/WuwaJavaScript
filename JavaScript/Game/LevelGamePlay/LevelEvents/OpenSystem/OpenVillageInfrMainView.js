"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenVillageInfrMainView = void 0;
const VillageInfrController_1 = require("../../../Module/VillageInfr/VillageInfrController");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenVillageInfrMainView extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, r)
    {

        return void 0 !== await VillageInfrController_1.VillageInfrController.OpenVillageInfrMainView()
    }
    GetViewName(e)
    {

        return "VillageInfrMainView"
    }
}
exports.OpenVillageInfrMainView = OpenVillageInfrMainView;
//# sourceMappingURL=OpenVillageInfrMainView.js.map
