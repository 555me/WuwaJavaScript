"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AssistedWalkSeqStateHandler = exports.AssistedWalkSeqRelation = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
Net_1 = require("../../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
AssistedWalkDefine_1 = require("../../../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkDefine");
AssistedWalkUtils_1 = require("../../../../NewWorld/Character/Common/Component/Move/AssistedWalk/AssistedWalkUtils");
AttachMoveUtils_1 = require("../../../../NewWorld/Character/Common/Component/Move/AttachMove/AttachMoveUtils");
NpcRelationDefine_1 = require("../../../../NewWorld/Character/Npc/Datas/NpcRelationDefine");
WorldFunctionLibrary_1 = require("../../../../World/Bridge/WorldFunctionLibrary");
SeqNpcPerformStateHandler_1 = require("./SeqNpcPerformStateHandler");
class AssistedWalkSeqRelation extends NpcRelationDefine_1.NpcRelation
{
    constructor()
    {
        super(...arguments);
        this.RelationType = 3;
        this.Key = "";
        this.LeaderEntityId = 0;
        this.FollowerEntityId = 0
    }
}
exports.AssistedWalkSeqRelation = AssistedWalkSeqRelation;
class AssistedWalkSeqStateHandler extends SeqNpcPerformStateHandler_1.SeqNpcPerformStateHandler
{
    get PerformType()
    {
        return 6
    }
    get RelationType()
    {
        return 3
    }
    Capture(e)
    {
        var t;
        o = AttachMoveUtils_1.AttachMoveUtils.GetRelation(e);
        if (o) return (t = new AssistedWalkSeqRelation).Key = e;
        t.LeaderEntityId = o.LeaderEntityId;
        t.FollowerEntityId = o.FollowerEntityId, t
    }
    Restore(e, t)
    {
        var o = EntitySystem_1.EntitySystem.Get(e.LeaderEntityId);
        s = EntitySystem_1.EntitySystem.Get(e.FollowerEntityId);
        o = o?.GetComponent(3);
        r = s?.GetComponent(1);
        s = s?.GetComponent(50);
        o?.Valid && r?.Valid && s ? this.njy(e.Key, o, r, s, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[SeqNpcPerformState] 搀扶恢复失败：Leader / Follower 组件无效", ["Key", e.Key], ["LeaderEntityId", e.LeaderEntityId], ["FollowerEntityId", e.FollowerEntityId], ["LeaderValid", o?.Valid], ["FollowerValid", r?.Valid], ["FollowerMoveComp", !!s])
    }
    njy(o, s, r, a, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 75, "[AttachMove][AssistedWalk] RequestStartImmediate", ["Key", o], ["Leader", s.Entity?.Id], ["Follower", r.Entity?.Id], ["Reason", e]);
        var e = s.Entity?.Id ?? 0;
        i = r.Entity?.Id ?? 0;
        e = (AttachMoveUtils_1.AttachMoveUtils.DeduplicateRelations(o, e, i, "[AttachMove][AssistedWalk][Immediate]"), ResourceSystem_1.ResourceSystem.Load(AssistedWalkDefine_1.DEFAULT_ASSISTED_WALK_DA_PATH, UE.BP_AssistedWalkConfig_C));
        if (e?.IsValid())
        {
            i = new AssistedWalkDefine_1.AssistedWalkParams(e);
            AssistedWalkUtils_1.AssistedWalkUtils.SendHoldHandRequest(s, r, 1, !0);
            this.sjy(s, r, i.AttachSocket, i.StartTransform);
            let t = !1;
            AssistedWalkUtils_1.AssistedWalkUtils.StartAssistedWalkBoth(s, a, e, !1; e =>
            {
                t || (t = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 75, "[AttachMove][AssistedWalk] first-exit-wins(Immediate) 触发", ["IsLeader", e]), (e ? a.MoveController : s.MoveComp?.MoveController)?.StopAssistedWalk(), AssistedWalkUtils_1.AssistedWalkUtils.PushOutLeader(s, r), AttachMoveUtils_1.AttachMoveUtils.DeleteRelation(o, "底层 endCallback 自然结束(Immediate)"))
            }), AttachMoveUtils_1.AttachMoveUtils.AddRelation(o, s, r, a, () =>
            {
                s.MoveComp?.MoveController?.StopAssistedWalk(), a.MoveController?.StopAssistedWalk()
            })
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 75, "[AttachMove][AssistedWalk][Immediate] 获取搀扶配置DA失败", ["DaPath", AssistedWalkDefine_1.DEFAULT_ASSISTED_WALK_DA_PATH])
    }
    sjy(e, t, o, s)
    {
        var r = e.Actor?.Mesh;
        !r?.IsValid() || o.length < 1 ? Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 75, "[AttachMove][AssistedWalk][Immediate] 瞬移 Follower 失败：Leader Mesh / Socket 无效", ["Socket", o], ["LeaderPbId", e.CreatureData.GetPbDataId()]) : (o = new UE.FName(o); r = r.D_GetSocketTransform(o, 1); o = UE.KismetMathLibrary.D_ComposeTransforms(s.ToUeTransform(), r); s = Transform_1.Transform.Create(e.ActorTransform); r = UE.KismetMathLibrary.D_ComposeTransforms(o, s.ToUeTransform()); e = UE.KismetMathLibrary.Quat_Rotator(r.GetRotation()); t.SetActorLocationAndRotation(r.GetTranslation(), e, "AssistedWalk.ImmediateTeleport", !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 75, "[AttachMove][AssistedWalk][Immediate] 瞬移 Follower 落位", ["Follower", t.Entity?.Id], ["TargetLoc";
r.GetTranslation()]); this.ajy(t))
    }
    ajy(e)
    {
        var t;
        o = e.Entity?.Id;
        void 0 !== o && WorldFunctionLibrary_1.default.GetEntityTypeByEntity(o) === Protocol_1.Aki.Protocol.kks.Proto_Npc && (o = Protocol_1.Aki.Protocol.ecs.create(), (t = Protocol_1.Aki.Protocol.Zks.create()).F4n = MathUtils_1.MathUtils.NumberToLong(e.CreatureData.GetCreatureDataId()); t.P5n = e.ActorLocationProxy; t.g8n = e.ActorRotationProxy; o.iVn = [t], Net_1.Net.Send(18037, o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 75, "[AttachMove][AssistedWalk][Immediate] 向服务器同步NPC位置", ["实体ID", t.F4n], ["X", t.P5n.X], ["Y", t.P5n.Y], ["Z", t.P5n.Z])
    }
}
exports.AssistedWalkSeqStateHandler = AssistedWalkSeqStateHandler;
//# sourceMappingURL=AssistedWalkSeqStateHandler.js.map
