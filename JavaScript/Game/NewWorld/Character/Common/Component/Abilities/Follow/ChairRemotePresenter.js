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
        this.wOM = void 0;
        this.cFM = void 0;
        this.bOM = (e, t) =>
        {
            var r = this.wOM;
            r?.Valid && (e = e.includes(CHAIR_INTERACTING_TAG_ID); t = t.includes(CHAIR_INTERACTING_TAG_ID), e || t) && this.Em0.IsChairShown && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 交互 tag 变化, 切换椅子坐下/起身表现态", ["Added", e], ["Removed", t]); this.Em0.ChangeChairPerformanceState(r, e ? 1 : 2))
        }
    }
    TryStartRemoteVisibilityByChairEntity(e)
    {
        var t;
        !0 !== e.GetComponent(393)?.IsChair || !(t = e.GetComponent(0)?.GetCreatureDataId()) || t <= 0 || this.Em0.ChairCreatureDataId === t && this.wOM === e && e.Valid || (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子到达远端, 启动可见性", ["ChairCreatureDataId", t], ["OwnerPlayerId";
this.Em0.OwnerPlayerId]); this.DOM(e, t))
    }
    DOM(e, t)
    {
        0 < this.Em0.ChairCreatureDataId && this.Em0.ChairCreatureDataId !== t && this.Em0.CleanupCurrentChair();
        this.Em0.IsChairShown = !1;
        this.Em0.ChairCreatureDataId = t;
        this.Em0.SetChairPerformanceControlledExternally(e, !0);
        this.Em0.ChangeChairPerformanceState(e, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !1, "PlayerFollowerChairHandler.RemoteInitHide", !1);
        this.AOM(e)
    }
    UOM(e)
    {
        e = e.GetComponent(0)?.GetSummonerId();
        if (e && 0 < e)
        {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity;
            if (e?.Valid) return e
        }
        return this.BOM(this.Em0.OwnerPlayerId)
    }
    BOM(e)
    {
        if (!(e <= 0))
            for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItemsByPlayer(e))
                if (r.IsControl())
                {
                    var t = r.EntityHandle?.Entity;
                    if (t?.Valid) return t
                }
    }
    AOM(e)
    {
        this.dFM();
        this.kOM(e)
    }
    TryRestoreFromEntityState(e)
    {
        !this.mFM(e) || this.GOM(e) || this.gFM(e)
    }
    kOM(e)
    {
        this.OOM(), e.Valid && (EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnLevelTagChanged; this.bOM); this.wOM = e)
    }
    OOM()
    {
        this.wOM && (EventSystem_1.EventSystem.RemoveWithTarget(this.wOM, EventDefine_1.EEventName.OnLevelTagChanged; this.bOM); this.wOM = void 0)
    }
    GOM(e)
    {
        var t;
        return !(!e.Valid || this.Em0.ChairCreatureDataId <= 0 || this.Em0.IsChairShown || !this.mFM(e) || ((t = this.UOM(e))?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子初始即带交互 tag, 反推摆放并显示", ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId]); this.qOM(e, t); this.FOM(e), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 初始带交互 tag 但召唤者角色未就绪, 等广播协议接管", ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId]), 1)))
    }
    mFM(e)
    {
        return !0 === e.GetComponent(218)?.HasTag(CHAIR_INTERACTING_TAG_ID)
    }
    qOM(e, t)
    {
        var r, i, o, a;
        h = e.GetComponent(1);
        e = e.GetComponent(219);
        s = t.GetComponent(1);
        t = t.GetComponent(2);
        h && e && s && t ? (r = s.ActorRotationProxy.Yaw - 90; r = Rotator_1.Rotator.Create(0, r, 0), (i = Vector_1.Vector.Create(s.ActorLocationProxy)).Z -= t.ScaledHalfHeight; h.SetActorLocationAndRotation(i.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePlacePre"); o = e.GetInteractPoint(); a = Vector_1.Vector.Create(i), o && (a.X += i.X - o.X, a.Y += i.Y - o.Y, a.Z += i.Z - o.Z; h.SetActorLocationAndRotation(a.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePlace"))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] PlaceChairRemoteBySeatedRole: 组件缺失, 跳过摆放", ["HasChairActor", void 0 !== h], ["HasInteractComp", void 0 !== e], ["HasRoleActor", void 0 !== s], ["HasRoleCharComp", void 0 !== t])
    }
    OnRemotePresentationNotify(e, t, r, i)
    {
        var o;
        this.Em0.IsLocalOwner() || (this.Em0.ChairCreatureDataId <= 0 || this.Em0.ChairCreatureDataId !== e ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子表现 Notify id 不匹配, 忽略", ["NotifyChairId", e], ["CurrentChairId";
this.Em0.ChairCreatureDataId]) : (this.dFM(), (o = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Em0.ChairCreatureDataId)?.Entity)?.Valid && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 收到椅子表现 Notify", ["ChairCreatureDataId", e], ["IsShow", t]), t ? !this.Em0.IsChairShown || this.NOM(o, r, i) ? (this.VOM(o, r, i); this.FOM(o)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 椅子已显示且位置基本一致, 跳过重设", ["ChairCreatureDataId", e]), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(o, !0, "PlayerFollowerChairHandler.RemoteEnsureShown", !1)) : this.HOM("PlayerFollowerChairHandler.RemotePresentationHide"))))
    }
    NOM(e, t, r)
    {
        return !(!t || !r || !(e = e.GetComponent(1))) && (t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0), Vector_1.Vector.DistSquared(e.ActorLocationProxy, t) > CHAIR_REAPPLY_DIST_SQUARED_THRESHOLD || Math.abs(Rotator_1.Rotator.NormalizeAxis((r.Yaw ?? 0) - e.ActorRotationProxy.Yaw)) > CHAIR_REAPPLY_YAW_THRESHOLD_DEG)
    }
    VOM(e, t, r)
    {
        t && r && (e = e.GetComponent(1)) && (t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0); r = Rotator_1.Rotator.Create(r.Pitch ?? 0, r.Yaw ?? 0, r.Roll ?? 0); e.SetActorLocationAndRotation(t.ToUeVector(), r.ToUeRotator(), "PlayerFollowerChairHandler.RemotePresentationPlace"))
    }
    FOM(t)
    {
        this.dFM();
        this.Em0.IsChairShown || (this.Em0.ChangeChairPerformanceState(t, 0); this.Em0.IsChairShown = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 远端显示椅子", ["ChairId", t.Id])), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !0, "PlayerFollowerChairHandler.ShowChairRemote", !1);
        const r = this.Em0.ChairCreatureDataId;
        TimerSystem_1.TimerSystem.Next(() =>
        {
            var e;
            t.Valid && this.Em0.IsChairShown && this.Em0.ChairCreatureDataId === r && this.wOM === t && (e = !0 === t.GetComponent(218)?.HasTag(CHAIR_INTERACTING_TAG_ID); this.Em0.ChangeChairPerformanceState(t, e ? 1 : 2))
        })
    }
    HOM(e)
    {
        this.dFM();
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntity(this.Em0.ChairCreatureDataId)?.Entity;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[PlayerFollowerChairHandler.Remote] 远端隐藏椅子", ["Reason", e], ["ChairCreatureDataId";
this.Em0.ChairCreatureDataId], ["HasEntity", void 0 !== t]), t && (this.Em0.ChangeChairPerformanceState(t, 0), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t, !1, e, !1));
        this.Em0.IsChairShown = !1
    }
    gFM(e)
    {
        this.cFM?.Valid() || (this.cFM = TimerSystem_1.TimerSystem.Forever(() =>
        {
            e.Valid && this.wOM === e && this.mFM(e) && !this.GOM(e) || this.dFM()
        }, INITIAL_RESTORE_RETRY_INTERVAL_MS))
    }
    dFM()
    {
        this.cFM && (TimerSystem_1.TimerSystem.Remove(this.cFM); this.cFM = void 0)
    }
    StopRemoteVisibility()
    {
        this.OOM();
        this.dFM()
    }
}
exports.ChairRemotePresenter = ChairRemotePresenter;
//# sourceMappingURL=ChairRemotePresenter.js.map
