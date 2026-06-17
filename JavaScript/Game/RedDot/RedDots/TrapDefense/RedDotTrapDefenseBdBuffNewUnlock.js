"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotTrapDefenseBdBuffNewUnlock = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotTrapDefenseBdBuffNewUnlock extends RedDotBase_1.RedDotBase
{

    OnGetParentName()
    {

        return "TrapDefenseBdSum"
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RedDotUpdateTrapDefenseBdBuffNewUnlock]
    }
    OnCheck()
    {

        return ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.RedDotNewUnlockBdBuff()
    }
}
exports.RedDotTrapDefenseBdBuffNewUnlock = RedDotTrapDefenseBdBuffNewUnlock;
//# sourceMappingURL=RedDotTrapDefenseBdBuffNewUnlock.js.map
