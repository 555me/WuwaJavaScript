"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckTrafficBlocked = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    VehicleStreamDefine_1 = require("../../Module/VehicleStream/VehicleStreamDefine"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTrafficBlocked extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, r) {
        var i = e;
        if (!i) return !1;
        let a = void 0;
        switch (i.Target.Type) {
            case "Target":
                a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i.Target.EntityId);
                break;
            case "Self":
                a = ActorUtils_1.ActorUtils.GetEntityByActor(r)
        }
        return !!(a && a.Entity?.Valid && (e = (e = a.Entity.GetComponent(353)) && e.GetVehicleTeamMember())) &&
            (void 0 !== (e = e.GetBlockTarget()) && (void 0 === i.MatchTarget || (0, VehicleStreamDefine_1
                .checkObstacleDetectionTypeMatch)(i.MatchTarget, e)) ? i.IsBlocked : !i.IsBlocked)
    }
}
exports.LevelConditionCheckTrafficBlocked = LevelConditionCheckTrafficBlocked;
//# sourceMappingURL=LevelConditionCheckTrafficBlocked.js.map
