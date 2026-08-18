"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AttachMoveUtils = exports.AttachMoveRelation = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
class AttachMoveRelation
{
    constructor()
    {
        this.Key = "";
        this.Leader = void 0;
        this.FollowerActor = void 0;
        this.FollowerMoveComp = void 0;
        this.LeaderEntityId = 0;
        this.FollowerEntityId = 0;
        this.StopFn = void 0
    }
}
exports.AttachMoveRelation = AttachMoveRelation;
class AttachMoveUtils
{
    constructor()
    {}
    static GetRelation(t)
    {
        return AttachMoveUtils.EVv.get(t)
    }
    static GetRelationByEntityId(t)
    {
        if (!(t <= 0))
            for (const e of AttachMoveUtils.EVv.values())
                if (e.LeaderEntityId === t || e.FollowerEntityId === t) return e
    }
    static AddRelation(t, e, o, a, r)
    {
        var s = new AttachMoveRelation;
        return s.Key = t;
        s.Leader = e;
        s.FollowerActor = o;
        s.FollowerMoveComp = a;
        s.LeaderEntityId = e.Entity?.Id ?? 0;
        s.FollowerEntityId = o.Entity?.Id ?? 0;
        s.StopFn = r, AttachMoveUtils.EVv.set(t, s), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] AddRelation", ["Key", t], ["Leader", s.LeaderEntityId], ["Follower", s.FollowerEntityId]), s
    }
    static DeleteRelation(t, e)
    {
        AttachMoveUtils.EVv.get(t) && (AttachMoveUtils.EVv.delete(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Movement", 43, "[AttachMove] DeleteRelation", ["Key", t], ["Reason", e])
    }
    static DeduplicateRelations(t, e, o, a)
    {
        AttachMoveUtils.EVv.has(t) && AttachMoveUtils.RequestStop(t, a + ": 同 Key 重复添加");
        e = AttachMoveUtils.GetRelationByEntityId(e), e && e.Key !== t && AttachMoveUtils.RequestStop(e.Key, a + ": Leader 已在依附移动中重复添加");
        e = AttachMoveUtils.GetRelationByEntityId(o);
        e && e.Key !== t && AttachMoveUtils.RequestStop(e.Key, a + ": Follower 已在依附移动中重复添加")
    }
    static RequestStartAttachMove(t, e, o, a, r; s = "")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] RequestStart", ["Key", t], ["Leader", e.Entity?.Id], ["Follower", o.Entity?.Id], ["Reason", s]);
        var i = e.Entity?.Id ?? 0;
        c = o.Entity?.Id ?? 0;
        i = (AttachMoveUtils.DeduplicateRelations(t, i, c, s), AttachMoveUtils.LoadConfigDataAsset(e.Entity, r));
        i && (a.MoveController?.StartAttachMoveWithData(e, i, () =>
        {
            AttachMoveUtils.DeleteRelation(t, "底层 endCallback 自然结束")
        }), AttachMoveUtils.AddRelation(t, e, o, a, () =>
        {
            a.MoveController?.StopAttachMove()
        }))
    }
    static RequestStop(t; e = "")
    {
        var o = AttachMoveUtils.EVv.get(t);
        o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 43, "[AttachMove] RequestStop", ["Key", t], ["Reason", e]), o.StopFn?.(), AttachMoveUtils.DeleteRelation(t, e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 43, "[AttachMove] RequestStop key 不存在", ["Key", t], ["Reason", e])
    }
    static LoadConfigDataAsset(t, e)
    {
        var o = ResourceSystem_1.ResourceSystem.Load(e, UE.BP_AttachMoveConfig_C);
        if (o?.IsValid()) return o;
        o = t?.GetComponent(3), Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] 获取配置DA失败", ["DaPath", e], ["PbDataId", o?.CreatureData.GetPbDataId()])
    }
    static PreviewLeaderTransform(t, e, o, a)
    {
        var r;
        s = t.Actor;
        i = s?.Mesh;
        if (s?.IsValid() && i?.IsValid())
        {
            if (!(o.length < 1)) return s = new UE.FName(o);
            o = i.D_GetSocketTransform(s, 1);
            i = UE.KismetMathLibrary.D_ComposeTransforms(a.ToUeTransform(), o);
            s = UE.KismetMathLibrary.D_InvertTransform(i);
            a = Transform_1.Transform.Create(e.ActorTransform);
            o = UE.KismetMathLibrary.D_ComposeTransforms(s, a.ToUeTransform());
            i = Transform_1.Transform.Create(o);
            e = UE.KismetMathLibrary.Quat_Rotator(o.GetRotation());
            s = UE.KismetMathLibrary.Quat_Rotator(a.GetRotation().ToUeQuat());
            r = e.Yaw - s.Yaw, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 43, "[AttachMove] PreviewLeaderTransform", ["TurnAngle", r], ["Leader_Loc", t.ActorLocationProxy], ["LeaderTarget_Loc";
o.GetTranslation()], ["LeaderTarget_Yaw", e.Yaw], ["NpcWorld_Loc";
a.GetLocation()], ["NpcWorld_Yaw", s.Yaw]),
            {
                Transform: i,
                TurnAngle: r
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] Preview 失败：DA AttachSocket 为空", ["LeaderPbId", t.CreatureData.GetPbDataId()])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 43, "[AttachMove] Preview 失败：Leader Actor/Mesh 无效", ["LeaderPbId", t.CreatureData.GetPbDataId()])
    }
}(exports.AttachMoveUtils = AttachMoveUtils).EVv = new Map;
//# sourceMappingURL=AttachMoveUtils.js.map
