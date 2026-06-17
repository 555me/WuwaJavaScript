"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PersonalImageBookRedDot = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
class PersonalImageBookRedDot extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnPersonalTipStateSet]
    }
    OnCheck()
    {

        return ModelManager_1.ModelManager.PersonalModel.CheckCanShowPersonalTip()
    }
}
exports.PersonalImageBookRedDot = PersonalImageBookRedDot;
//# sourceMappingURL=PersonalImageBookRedDot.js.map
