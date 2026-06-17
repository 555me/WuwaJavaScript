"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowUtils = void 0;
const IComponent_1 = require("../../../../../../../UniverseEditor/Interface/IComponent"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    IFollow_1 = require("./IFollow");
class FollowUtils {
    static GetPlayerFollowHandler(o, l) {
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o)
            ?.GetComponent(241)
            ?.GetOrCreateHandler(l)
    }
    static GetPlayerFollowShooter(o) {
        return FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter)
            ?.GetFollowShooter()
    }
    static SetPlayerFollowShooterEnable(o, l, e = 1, r = "") {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter);
        return !!o && o.SetFollowShooterEnable(l, e, "FollowUtils: " + r)
    }
    static IsFollowShooterEnable(o) {
        return !!FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter)
            ?.IsFollowShooterEnable()
    }
    static GetPlayerFollowVehicle(o, l) {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.Vehicle)
            ?.GetPlayerFollowVehicle(l);
        if (o) return ModelManager_1.ModelManager.CreatureModel.GetEntity(o)
    }
    static IsFollowingPlayer(o, l) {
        for (const r in IFollow_1.EPlayerFollowerHandlerType)
            if (!isNaN(Number(r))) {
                var e = Number(r);
                if (FollowUtils.GetPlayerFollowHandler(l, e)
                    ?.HasFollower(o)) return !0
            } return !1
    }
    static IsFollowShooter(o) {
        return o.Entity ? !!o.Entity?.GetComponent(239) : !!(o = ModelManager_1.ModelManager.CreatureModel
            .GetCompleteEntityData(o.PbDataId)) && !!(0, IComponent_1.getComponent)(o.ComponentsData,
            "FollowShooterComponent")
    }
    static IsFollowShooterByEntity(o) {
        return !!o.GetComponent(239)
    }
    static ShouldForwardToFrontChar(o) {
        o = o.GetComponent(239);
        if (o.IsAutonomousProxy) {
            var l, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem?.EntityHandle?.Entity;
            if (e) return l = e.GetComponent(0)
                .GetRoleId(), o.GetApplyTriggerRoles()
                .includes(l) ? e : void 0
        }
    }
}
exports.FollowUtils = FollowUtils;
//# sourceMappingURL=FollowUtils.js.map
