"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemAdmissionStudentCard = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemAdmissionStudentCard extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, s)
    {

        return await UiManager_1.UiManager.OpenViewAsync("AdmissionStudentCardView"), !0
    }
    GetViewName(e)
    {

        return "AdmissionStudentCardView"
    }
}
exports.OpenSystemAdmissionStudentCard = OpenSystemAdmissionStudentCard;
//# sourceMappingURL=OpenSystemAdmissionStudentCard.js.map
