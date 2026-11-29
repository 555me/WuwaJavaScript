"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairRemotePresenter = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
INITIAL_RESTORE_RETRY_INTERVAL_MS = 500;
CHAIR_REAPPLY_DIST_SQUARED_THRESHOLD = 625;
CHAIR_REAPPLY_YAW_THRESHOLD_DEG = 5;
CHAIR_INTERACTING_TAG_ID = -613530467;
class ChairRemotePresenter
{
    constructor(e)
    {
        this.Em0 = e;
        this.QXM = void 0;
        this.FZM = void 0;
        this.zXM = (e, t) =>
        {
            var r = this.QXM;
            r?.Valid && (e = e.includes(CHAIR_INTERACTING_TAG_ID); t = t.includes(CHAIR_INTERACTING_TAG_ID), e || t) && this.Em0.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 交互 tag 变化, 切换椅子坐下/起身表现态", ["Added", e], ["Removed", t]); this.Em0.ChangeChairPerformanceState(r, e ? 1 : 2))
        }
    }
    TryStartRemoteVisibilityByChairEntity(e)
    {
        var t;
        !0 !== e.GetComponent(400)?.IsChair || !(t = e.GetComponent(0)?.GetCreatureDataId()) || t <= 0 || this.Em0.ChairCreatureDataId === t && this.QXM === e && e.Valid || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子到达远端, 启动可见性", ["ChairCreatureDataId", t], ["OwnerPlayerId";
this.Em0.OwnerPlayerId]); this.JXM(e, t))
    }
    JXM(e, t)
    {
        0 < this.Em0.ChairCreatureDataId && this.Em0.ChairCreatureDataId !== t && this.Em0.CleanupCurrentChair();
        this.Em0.IsChairShown = !1;
        this.Em0.ChairCreatureDataId = t;
        this.Em0.SetChairPerformanceControlledExternally(e, !0);
        this.Em0.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RemoteInitHide", !1);
        this.ZXM(e)
    }
    eYM(e)
    {
        e = e.GetComponent(0)?.GetSummonerId();
        if (e && 0 < e)
        {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity;
            if (e?.Valid) return e
        }
        return this.tYM(this.Em0.OwnerPlayerId)
    }
    tYM(e)
    {
        if (!(e <= 0))
            for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItemsByPlayer(e))
                if (r.IsControl())
                {
                    var t = r.EntityHandle?.Entity;
                    if (t?.Valid) return t
                }
    }
    ZXM(e)
    {
        this.NZM();
        this.rYM(e)
    }
    TryRestoreFromEntityState(e)
    {
        !this.VZM(e) || this.oYM(e) || this.HZM(e)
    }
    rYM(e)
    {
        this.nYM(), e.Valid && (EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnLevelTagChanged; this.zXM); this.QXM = e)
    }
    nYM()
    {
        this.QXM && (EventSystem_1.EventSystem.RemoveWithTarget(this.QXM, EventDefine_1.EEventName.OnLevelTagChanged; this.zXM); this.QXM = void 0)
    }
    oYM(e)
    {
        var t;
        return !(!e.Valid || this.Em0.ChairCreatureDataId <= 0 || this.Em0.IsChairShown || !this.VZM(e) || ((t = this.eYM(e))?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子初始即带交互 tag, 反推摆放并显示", ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId]); this.sYM(e, t); this.aYM(e), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 初始带交互 tag 但召唤者角色未就绪, 等广播协议接管", ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId]), 1)))
    }
    VZM(e)
    {
        return !0 === e.GetComponent(220)?.HasTag(CHAIR_INTERACTING_TAG_ID)
    }
    sYM(e, t)
    {
        var r, i, o, a;
        h = e.GetComponent(1);
        e = e.GetComponent(221);
        s = t.GetComponent(1);
        t = t.GetComponent(2);
        h && e && s && t ? (r = s.ActorRotationProxy.Yaw - 90; r = Rotator_1.Rotator.Create(0, r, 0), (i = Vector_1.Vector.Create(s.ActorLocationProxy)).Z -= t.ScaledHalfHeight; h.SetActorLocationAndRotation(i.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePlacePre"); o = e.GetInteractPoint(); a = Vector_1.Vector.Create(i), o && (a.X += i.X - o.X, a.Y += i.Y - o.Y, a.Z += i.Z - o.Z; h.SetActorLocationAndRotation(a.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePlace"))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] PlaceChairRemoteBySeatedRole: 组件缺失, 跳过摆放", ["HasChairActor", void 0 !== h], ["HasInteractComp", void 0 !== e], ["HasRoleActor", void 0 !== s], ["HasRoleCharComp", void 0 !== t])
    }
    OnRemotePresentationNotify(e, t, r, i)
    {
        var o;
        this.Em0.IsLocalOwner() || (this.Em0.ChairCreatureDataId <= 0 || this.Em0.ChairCreatureDataId !== e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子表现 Notify id 不匹配, 忽略", ["NotifyChairId", e], ["CurrentChairId";
this.Em0.ChairCreatureDataId]) : (this.NZM(), (o = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Em0.ChairCreatureDataId)?.Entity)?.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 收到椅子表现 Notify", ["ChairCreatureDataId", e], ["IsShow", t]), t ? !this.Em0.IsChairShown || this.hYM(o, r, i) ? (this.lYM(o, r, i); this.aYM(o)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子已显示且位置基本一致, 跳过重设", ["ChairCreatureDataId", e]), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(o, !0, "PlayerFollowerChairHandler.RemoteEnsureShown", !1)) : this._YM("PlayerFollowerChairHandler.RemotePresentationHide"))))
    }
    hYM(e, t, r)
    {
        return !(!t || !r || !(e = e.GetComponent(1))) && (t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), Vector_1.Vector.DistSquared(e.ActorLocationProxy, t) > CHAIR_REAPPLY_DIST_SQUARED_THRESHOLD || Math.abs(Rotator_1.Rotator.NormalizeAxis((r.Yaw ?? 0) - e.ActorRotationProxy.Yaw)) > CHAIR_REAPPLY_YAW_THRESHOLD_DEG)
    }
    lYM(e, t, r)
    {
        t && r && (e = e.GetComponent(1)) && (t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0); r = Rotator_1.Rotator.Create(r.Pitch ?? 0, r.Yaw ?? 0, r.Roll ?? 0); e.SetActorLocationAndRotation(t.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePresentationPlace"))
    }
    aYM(t)
    {
        this.NZM();
        this.Em0.IsChairShown || (this.Em0.ChangeChairPerformanceState(t, 0); this.Em0.IsChairShown = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 远端显示椅子", ["ChairId", t.Id])), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !0, "PlayerFollowerChairHandler.ShowChairRemote", !1);
        const r = this.Em0.ChairCreatureDataId;
        TimerSystem_1.TimerSystem.Next(() =>
        {
            var e;
            t.Valid && this.Em0.IsChairShown && this.Em0.ChairCreatureDataId === r && this.QXM === t && (e = !0 === t.GetComponent(220)?.HasTag(CHAIR_INTERACTING_TAG_ID); this.Em0.ChangeChairPerformanceState(t, e ? 1 : 2))
        })
    }
    _YM(e)
    {
        this.NZM();
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Em0.ChairCreatureDataId)?.Entity;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 远端隐藏椅子", ["Reason", e], ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId], ["HasEntity", void 0 !== t]), t && (this.Em0.ChangeChairPerformanceState(t, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, e, !1));
        this.Em0.IsChairShown = !1
    }
    HZM(e)
    {
        this.FZM?.Valid() || (this.FZM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            e.Valid && this.QXM === e && this.VZM(e) && !this.oYM(e) || this.NZM()
        }, INITIAL_RESTORE_RETRY_INTERVAL_MS))
    }
    NZM()
    {
        this.FZM && (TimerSystem_1.TimerSystem.Remove(this.FZM); this.FZM = void 0)
    }
    StopRemoteVisibility()
    {
        this.nYM();
        this.NZM()
    }
}
exports.ChairRemotePresenter = ChairRemotePresenter;
//# sourceMappingURL=ChairRemotePresenter.js.map
