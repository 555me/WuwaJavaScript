"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JellyfishFollowShooterController = void 0;
const ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ThrowFollowShooterInteractPoint_1 = require("../../SceneInteractThrowFollowShooter/ThrowFollowShooterInteractPoint");
class JellyfishFollowShooterController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.UpS(), !0
    }
    static OnClear()
    {
        return this.xpS(), !0
    }
    static UpS()
    {
        Net_1.Net.Register(17361; e =>
        {
            for (const t of e.R5n)
            {
                var r = t.jfS;
                o = t.WfS;
                ModelManager_1.ModelManager.JellyfishFollowShooterModel.SetJellyfishFollowShooterAbility(r, o)
            }
        })
    }
    static xpS()
    {
        Net_1.Net.UnRegister(17361)
    }
    static HasBestInteractPoint()
    {
        return (ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.PlayerInfoModel.GetId())?.GetComponent(114))?.GetBestInteractPoint() instanceof ThrowFollowShooterInteractPoint_1.ThrowFollowShooterInteractPoint
    }
    static StartMoveToTargetPoint(e)
    {
        var r = e.Id;
        o = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.PlayerInfoModel.GetId())?.GetComponent(114);
        t = o?.GetBestInteractPoint();
        if (!(t instanceof ThrowFollowShooterInteractPoint_1.ThrowFollowShooterInteractPoint)) return !1;
        var l = t.GetLocation();
        n = t.GetEntityHandle().Entity;
        if (!l || !n) return !1;
        ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(r, "TargetEntityId"; t.GetEntityHandle().Id), ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(r, "TargetPoint", l.X, l.Y, l.Z), ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.RemoveInteractingPoint();
        n = o.AddInteractingPoint(t), ModelManager_1.ModelManager.JellyfishFollowShooterModel.SetCurrentInteractingPointId(n);
        r = e.GetComponent(3)?.Actor;
        return r && (r.CapsuleComponent.SetCollisionResponseToChannel(0, 0), r.Mesh.SetCollisionResponseToChannel(0, 0)), !0
    }
    static StartBackToPlayer(e)
    {
        var r = e.Id;
        r = (ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(r, "TargetEntityId"), ControllerHolder_1.ControllerHolder.BlackboardController.SetBooleanValueByEntity(e.Id, "NeedBack", !0), ControllerHolder_1.ControllerHolder.JellyfishFollowShooterController.RemoveInteractingPoint(); e.GetComponent(3)?.Actor);
        r && (r.CapsuleComponent.SetCollisionResponseToChannel(0, 2), r.Mesh.SetCollisionResponseToChannel(0, 2))
    }
    static RemoveInteractingPoint()
    {
        var e = ModelManager_1.ModelManager.JellyfishFollowShooterModel.GetCurrentInteractingPointId();
        void 0 !== e && ((ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.PlayerInfoModel.GetId())?.GetComponent(114))?.RemoveInteractingPoint(e), ModelManager_1.ModelManager.JellyfishFollowShooterModel.SetCurrentInteractingPointId(void 0))
    }
    static CheckIsInFollow(e)
    {
        e = e.Id;
        return void 0 === ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(e, "TargetEntityId")
    }
}
exports.JellyfishFollowShooterController = JellyfishFollowShooterController;
//# sourceMappingURL=JellyfishFollowShooterController.js.map
