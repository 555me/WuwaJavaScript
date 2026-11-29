"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowUtils = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
IComponent_1 = require("../../../../../../../UniverseEditor/Interface/IComponent");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
IFollow_1 = require("./IFollow");
class FollowUtils
{
    static GetPlayerFollowHandler(o, e)
    {
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(o)?.GetComponent(249)?.GetOrCreateHandler(e)
    }
    static GetPlayerFollowShooter(o)
    {
        return FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter)?.GetFollowShooter()
    }
    static SetPlayerFollowShooterEnable(o, e; l = 1; r = "")
    {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter);
        return !!o && o.SetFollowShooterEnable(e, l, "FollowUtils: " + r)
    }
    static IsFollowShooterEnable(o)
    {
        return !!FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.FollowShooter)?.IsFollowShooterEnable()
    }
    static GetPlayerFollowVehicle(o, e)
    {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.Vehicle)?.GetPlayerFollowVehicle(e);
        if (o) return ModelManager_1.ModelManager.CreatureModel.GetEntity(o)
    }
    static GetPlayerFollowChair(o)
    {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.Chair)?.GetChairCreatureDataId();
        if (o) return ModelManager_1.ModelManager.CreatureModel.GetEntity(o)
    }
    static SummonChairByOwnerEntity(o)
    {
        var e;
        l = EntitySystem_1.EntitySystem.Get(o);
        return l?.Valid ? (l = l.GetComponent(0)?.GetPlayerId() ?? 0) ? (e = FollowUtils.GetPlayerFollowHandler(l, IFollow_1.EPlayerFollowerHandlerType.Chair)) ? (e.SummonChair(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[Chair] 找不到ChairHandler", ["PlayerId", l]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[Chair] 施法者无有效PlayerId", ["ownerEntityId", o]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[Chair] 无法找到施法者实体", ["ownerEntityId", o]), !1)
    }
    static IsFollowingPlayer(o, e)
    {
        for (const r in IFollow_1.EPlayerFollowerHandlerType)
            if (!isNaN(Number(r)))
            {
                var l = Number(r);
                if (FollowUtils.GetPlayerFollowHandler(e, l)?.HasFollower(o)) return !0
            } return !1
    }
    static IsFollowShooter(o)
    {
        return o.Entity ? !!o.Entity?.GetComponent(247) : !!(o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o.PbDataId)) && !!(0, IComponent_1.getComponent)(o.ComponentsData, "FollowShooterComponent")
    }
    static IsFollowShooterByEntity(o)
    {
        return !!o.GetComponent(247)
    }
    static ShouldForwardToFrontChar(o)
    {
        o = o.GetComponent(247);
        if (o.IsAutonomousProxy)
        {
            var e;
            l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem?.EntityHandle?.Entity;
            if (l) return e = l.GetComponent(0).GetRoleId();
            o.GetApplyTriggerRoles().includes(e) ? l : void 0
        }
    }
    static GetPlayerFollowMecha(o)
    {
        o = FollowUtils.GetPlayerFollowHandler(o, IFollow_1.EPlayerFollowerHandlerType.Mecha)?.GetPlayerFollowMecha();
        if (o) return ModelManager_1.ModelManager.CreatureModel.GetEntity(o)
    }
}
exports.FollowUtils = FollowUtils;
//# sourceMappingURL=FollowUtils.js.map
