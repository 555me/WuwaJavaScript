"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AssistedWalkUtils = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../../GlobalData");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ColorUtils_1 = require("../../../../../../Utils/ColorUtils");
CharacterNameDefines_1 = require("../../../CharacterNameDefines");
AttachMoveUtils_1 = require("../AttachMove/AttachMoveUtils");
AssistedWalkDefine_1 = require("./AssistedWalkDefine");
class AssistedWalkUtils
{
    constructor()
    {}
    static ArePartnerComponentsAlive(t, e, s)
    {
        return !!t.every(t => t?.Valid ?? !0) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, e, ["PbDataId", s?.CreatureData.GetPbDataId()]), !1)
    }
    static SaveAndDisableSightLockMode(t)
    {
        var e;
        t = t?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
        return t ? (e = t.SightLockMode; t.SightLockMode = 0, e) : 0
    }
    static RestoreSightLockMode(t; e = 0)
    {
        t = t?.Actor?.Mesh?.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE);
        t && (t.SightLockMode = e)
    }
    static RequestStartAssistedWalk(t, e, s, a, i, o; l = ""; r = 1)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove][AssistedWalk] RequestStart", ["Key", t], ["Leader", e.Entity?.Id], ["Follower", s.Entity?.Id], ["Reason", l]);
        var l = e.Entity?.Id ?? 0;
        c = s.Entity?.Id ?? 0;
        AttachMoveUtils_1.AttachMoveUtils.DeduplicateRelations(t, l, c, "[AttachMove][AssistedWalk]"), AssistedWalkUtils.SendHoldHandRequest(e, s, r, !0), AssistedWalkUtils.dhy(e, s, a, i, o, () =>
        {
            AttachMoveUtils_1.AttachMoveUtils.DeleteRelation(t, "底层 endCallback 自然结束")
        }), AttachMoveUtils_1.AttachMoveUtils.AddRelation(t, e, s, a, () =>
        {
            e.MoveComp?.MoveController?.StopAssistedWalk(), a.MoveController?.StopAssistedWalk()
        })
    }
    static RequestStopAssistedWalk(t; e = ""; s = 1)
    {
        var a = AttachMoveUtils_1.AttachMoveUtils.GetRelation(t);
        a?.Leader && a.FollowerActor && AssistedWalkUtils.SendHoldHandRequest(a.Leader, a.FollowerActor, s, !1), AttachMoveUtils_1.AttachMoveUtils.RequestStop(t, e)
    }
    static GetRelation(t)
    {
        return AttachMoveUtils_1.AttachMoveUtils.GetRelation(t)
    }
    static GetRelationByEntityId(t)
    {
        return AttachMoveUtils_1.AttachMoveUtils.GetRelationByEntityId(t)
    }
    static SendHoldHandRequest(t, e, s, a)
    {
        var i = Protocol_1.Aki.Protocol.J8u.create();
        i.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner();
        i.F4n = t.CreatureData.GetCreatureDataId();
        i.TVn = e.CreatureData.GetCreatureDataId();
        i.i7u = s;
        i.r7u = a;
        i.n3s = 1, Net_1.Net.Call(23050, i, () =>
        {})
    }
    static dhy(s, a, i, t, o, l)
    {
        const e = s.Entity?.GetComponent(32);
        if (s.MoveComp?.MoveController && e)
        {
            const c = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_AssistedWalkConfig_C);
            if (c?.IsValid())
            {
                const n = new AssistedWalkDefine_1.AssistedWalkParams(c);
                var r = AttachMoveUtils_1.AttachMoveUtils.PreviewLeaderTransform(s, a, n.AttachSocket, n.StartTransform);
                if (r)
                {
                    AssistedWalkUtils.Lz.DeepCopy(r.Transform.GetLocation()), AssistedWalkUtils.Lz.Tuple[2] = s.ActorLocationProxy.Tuple[2], c.Debug && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, AssistedWalkUtils.Lz.ToUeVector(), 30, 10, ColorUtils_1.ColorUtils.LinearRed, 5);
                    const A = r.TurnAngle;
                    e.AddCustomSetPlayerControl(!0), e.AddCustomSetCollision(a, !0), e.AddCustomMoveToLocation(AssistedWalkUtils.Lz, () =>
                    {
                        var t = AssistedWalkUtils.INy(n.StartTransform.GetLocation());
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] PrePositionTurn", ["PreviewTurnAngle", A], ["FinalTurnAngle", t], ["LocalOffset", n.StartTransform.GetLocation()], ["RotationType", "FaceToTarget"]), e.AddCustomSetTurnToTarget(a, t, 0, () =>
                        {
                            let e = !1;
                            AssistedWalkUtils.StartAssistedWalkBoth(s, i, c, o; t =>
                            {
                                e || (e = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] first-exit-wins 触发", ["IsLeader", t]), (t ? i.MoveController : s.MoveComp?.MoveController)?.StopAssistedWalk(), AssistedWalkUtils.PushOutLeader(s, a); t = s.Entity?.GetComponent(32), a.Owner?.IsValid() && t?.AddCustomSetCollision(a, !1), l?.())
                            })
                        })
                    })
                }
                else
                {
                    Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] 反推 Leader 站位失败，跳过预移动直接启动", ["DaPath", t]);
                    let e = !1;
                    void AssistedWalkUtils.StartAssistedWalkBoth(s, i, c, o; t =>
                    {
                        e || (e = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove][AssistedWalk] first-exit-wins(fallback) 触发", ["IsLeader", t]), (t ? i.MoveController : s.MoveComp?.MoveController)?.StopAssistedWalk(), AssistedWalkUtils.PushOutLeader(s, a), l?.())
                    })
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] 获取搀扶配置DA失败", ["DaPath", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove][AssistedWalk] 前置编排缺少 Leader Move/Action 组件", ["DaPath", t])
    }
    static INy(t)
    {
        return t.X || t.Y ? MathUtils_1.MathUtils.WrapAngle(Math.atan2(t.Y, -t.X) * MathUtils_1.MathUtils.RadToDeg) : 0
    }
    static StartAssistedWalkBoth(t, e, s, a, i)
    {
        t.MoveComp?.MoveController.StartLeaderAssistedWalkWithData(s, i ? () =>
        {
            i(!0)
        } : void 0, a), e.MoveController.StartAssistedWalkWithData(t, s, i ? () =>
        {
            i(!1)
        } : void 0, a)
    }
    static PushOutLeader(t, e)
    {
        var s;
        a = t.Actor?.CapsuleComponent;
        i = e.Owner?.CapsuleComponent;
        a?.IsValid() && i?.IsValid() && (a = a.GetScaledCapsuleRadius() + i.GetScaledCapsuleRadius(); i = t.ActorLocationProxy; e = e.ActorLocationProxy, a <= (s = Vector_1.Vector.Dist2D(i, e)) || (a = a - s + 1; s = AssistedWalkUtils.Lz, i.Subtraction(e, s), s.Tuple[2] = 0, s.Normalize() || s.Set(1, 0, 0), s.MultiplyEqual(a), s.AdditionEqual(i); t.SetActorLocation(s.ToUeVector(), "AssistedWalk.ExitPushOut", !1)))
    }
}(exports.AssistedWalkUtils = AssistedWalkUtils).Lz = Vector_1.Vector.Create();
//# sourceMappingURL=AssistedWalkUtils.js.map
