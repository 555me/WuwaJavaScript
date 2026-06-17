"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LineCrossChallengeRedDot = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotBase_1 = require("../../../../RedDot/RedDotBase");
class LineCrossChallengeRedDot extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RefreshLineCrossChallengeRedDot]
    }
    OnCheck(e)
    {

        return ModelManager_1.ModelManager.LineCrossModel.GetChallengeRedDotState(e)
    }
}
exports.LineCrossChallengeRedDot = LineCrossChallengeRedDot;
//# sourceMappingURL=LineCrossChallengeRedDot.js.map
