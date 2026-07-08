"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckNewPlayerSupportV2 = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckNewPlayerSupportV2 extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, r)
    {
        return !!e.LimitParams && !!(e = e.LimitParams.get("Has")) && (e = 1 === parseInt(e), 0 < ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2).length == e)
    }
}
exports.LevelConditionCheckNewPlayerSupportV2 = LevelConditionCheckNewPlayerSupportV2;
//# sourceMappingURL=LevelConditionCheckNewPlayerSupportV2.js.map
