"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrackMarkExpressController = exports.TrackVision = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
TickSystem_1 = require("../../../../../Core/Tick/TickSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
MapController_1 = require("../../../Map/Controller/MapController");
MapDefine_1 = require("../../../Map/MapDefine");
MapUtil_1 = require("../../../Map/MapUtil");
TrackController_1 = require("../../../Track/TrackController");
GeneralLogicTreeUtil_1 = require("../../GeneralLogicTreeUtil");
INVALID_MARKID = 0;

function isLogicBtNodeType(t)
{
    return "ConditionSelector" === t || "ParallelSelect" === t || "Sequence" === t || "Select" === t
}

function sanitizeOverrideChild(t, e, i, r)
{
    if (t)
    {
        t = e.GetNodeConfig(i);
        if (t && isLogicBtNodeType(t.Type)) return !0;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("GeneralLogicTree", 74, "OverrideChildNodeTrackTarget 仅可配置在逻辑节点上，将被忽略", ["行为树Id", r], ["节点Id", i], ["节点类型", t?.Type])
    }
    return !1
}

function buildOutOfRangeRuntimeFromLocations(t, e, i, r)
{
    var s = Vector_1.Vector.Create(t.TrackPos.X ?? 0, t.TrackPos.Y ?? 0, t.TrackPos.Z ?? 0);
    a = Vector_1.Vector.Create(t.Center.X ?? 0, t.Center.Y ?? 0, t.Center.Z ?? 0);
    e = sanitizeOverrideChild(!0 === t.OverrideChildNodeTrackTarget, e, i, r);
    return {
        Targets: [s],
        Center: a,
        RadiusSq: (t.Radius ?? 0) * (t.Radius ?? 0),
        OverrideChildNodeTrackTarget: e
    }
}

function buildOutOfRangeRuntimeFromEntities(t, e, i, r)
{
    var s = Vector_1.Vector.Create(t.Center.X ?? 0, t.Center.Y ?? 0, t.Center.Z ?? 0);
    e = sanitizeOverrideChild(!0 === t.OverrideChildNodeTrackTarget, e, i, r);
    return {
        Targets: [t.TrackEntityId],
        Center: s,
        RadiusSq: (t.Radius ?? 0) * (t.Radius ?? 0),
        OverrideChildNodeTrackTarget: e
    }
}
class TrackVision
{
    constructor()
    {
        this.VisionOwnerId = 0;
        this.DungeonId = 0;
        this.ConfigIndex = 0;
        this.EntityId = 0
    }
}
exports.TrackVision = TrackVision;
class TrackMarkExpressController
{
    constructor(t)
    {
        this.Yre = t;
        this.JQt = new Map
    }
    Clear()
    {
        for (var [, t] of this.JQt) t.Destroy();
        this.JQt.clear()
    }
    GetNodeTrackMarkCreator(t)
    {
        return this.JQt.get(t)
    }
    GetAllTrackMarkCreator()
    {
        return this.JQt
    }
    EnableTrack(t)
    {
        for (var [, e] of this.JQt) e.EnableTrack(t)
    }
    IsSuppressedByAncestor(t)
    {
        let e = this.Yre.GetNodeConfig(t)?.ParentNodeId;
        for (; void 0 !== e && 0 !== e;)
        {
            var i = this.JQt.get(e);
            if (i && i.HasOverrideChildNode() && i.IsCurrentlyOutOfRange()) return !0;
            i = this.Yre.GetNodeConfig(e);
            e = i?.ParentNodeId
        }
        return !1
    }
    NotifyDescendantsRefreshSuppression(t)
    {
        for (var [e, i] of this.JQt) e !== t && this.Pvv(e, t) && (e = this.IsSuppressedByAncestor(e), i.ApplyRangeState(e))
    }
    Pvv(t, e)
    {
        let i = this.Yre.GetNodeConfig(t)?.ParentNodeId;
        for (; void 0 !== i && 0 !== i;)
        {
            if (i === e) return !0;
            var r = this.Yre.GetNodeConfig(i);
            i = r?.ParentNodeId
        }
        return !1
    }
    CreateMapMarks()
    {
        for (var [, t] of this.JQt) t.CreateMapMarks()
    }
    UpdateLevelPlayConditionalMarks()
    {
        for (var [, t] of this.JQt) t.UpdateLevelPlayConditionalMark()
    }
    UpdateOnNodeStatusChange(t, e, i)
    {
        var r = e.TrackTarget;
        if (r) switch (i)
        {
            case Protocol_1.Aki.Protocol.BNs._5n:
                "ChildQuest" !== e.NodeType && e.ContainTag(0) && this.pY1(e.NodeId, t, r, t.IsOccupied);
                break;
            case Protocol_1.Aki.Protocol.BNs.Proto_CompletedSuccess:
            case Protocol_1.Aki.Protocol.BNs.Proto_CompletedFailed:
                this.vY1(e.NodeId);
                break;
            case Protocol_1.Aki.Protocol.BNs.Proto_Destroy:
                this.yY1(e.NodeId)
        }
    }
    UpdateOnChildQuestNodeStatusChange(t, e, i)
    {
        var r = t.TrackTarget;
        r && (e && (e = this.Yre.IsOccupied; this.pY1(t.NodeId; this.Yre, r, e)), i) && this.vY1(t.NodeId)
    }
    OnBtApplyExpressionOccupation(t)
    {
        if (!t)
            for (var [, e] of this.JQt) e.OnExpressOccupied()
    }
    OnBtReleaseExpressionOccupation(t)
    {
        if (!t)
            for (var [, e] of this.JQt) e.OnExpressOccupationRelease()
    }
    OnSuspend(t)
    {
        this.OnBtApplyExpressionOccupation(!1)
    }
    OnCancelSuspend()
    {
        this.Yre.IsOccupied || this.OnBtReleaseExpressionOccupation(!1)
    }
    pY1(t, e, i, r)
    {
        this.SY1(t, e, i).OnNodeStart(r)
    }
    vY1(t)
    {
        this.GetNodeTrackMarkCreator(t)?.OnNodeEnd();
        this.yY1(t)
    }
    SY1(t, e, i)
    {
        var r = this.GetNodeTrackMarkCreator(t);
        if (r) return r;
        let s = 0;
        r = e.GetNode(t), "ChildQuest" === r?.NodeType && r.CustomTrackIconId && (s = r.CustomTrackIconId);
        r = new NodeTrackMark(this, e, e.TreeIncId, e.TreeConfigId, t, s, i);
        return this.JQt.set(t, r), r
    }
    yY1(t)
    {
        this.GetNodeTrackMarkCreator(t)?.Destroy();
        this.JQt.delete(t)
    }
}
exports.TrackMarkExpressController = TrackMarkExpressController;
class NodeTrackMark
{
    constructor(t, e, i, r, s, a, o)
    {
        switch (this.OQt = t; this.eXt = e; this.$mt = i; this.Yut = r; this.Jut = s; this.pig = a; this.Lo = o; this.MarkRange = 0; this.RangeMarkShowDis = 0; this.Avv = () =>
            {
                var t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
                t && (this.ComputeRangeState(t); t = this.OQt.IsSuppressedByAncestor(this.Jut); this.ApplyRangeState(t))
            }; this.zQt = []; this.Uvv = []; this.Dvv = []; this.xvv = void 0; this.Bvv = !1; this.kvv = !1; this.Gvv = !1; this.qvv = void 0; this.RDc = void 0; this.ZQt = new Map; this.tXt = new Map; this.iXt = new Map; this.Ovv = new Set; this.oXt = new Map; this.rXt = !1; this.nXt = !1; this.Fvv = !1; this.sXt = (t, e) =>
            {
                this.ZQt.size && (t = this.ZQt.get(t)) && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt); this.eXt?.IsOccupied || this.eXt?.IsTracking && (t.EntityId = e; e = this.hXt(t.DungeonId, t, "CaptureVisions", t.ConfigIndex), ModelManager_1.ModelManager.MapModel.SetTrackMark(this.MarkType, e, !0)))
            }; this.aXt = t =>
            {
                var e;
                this.ZQt.size && (e = this.ZQt.get(t)) && (this.ZQt.delete(t); this.ZQt.size || (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt) || EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt)) || EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt); t = this.oXt.get(e.ConfigIndex); this.iXt.set(e.ConfigIndex, !0), t) && this.lXt(t, e.ConfigIndex)
            }; this.egt = (t, e, i, r, s) =>
            {
                e === this.$mt && i === this.Jut && (this.tXt.set(r, s); this.DefaultMapMarkId ? (i = this.tXt.get(this.DefaultMapMarkId)) !== this.eXt.ContainTag(13) && (i ? this.eXt.AddTag(13) : this.eXt.RemoveTag(13), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RangeTrackStateChanged, e)) : this.eXt.RemoveTag(13))
            }, o.TrackType.Type)
        {
            case "Locations":
                for (const l of o.TrackType.Locations) this.Uvv.push(Vector_1.Vector.Create(l.X ?? 0, l.Y ?? 0, l.Z ?? 0));
                this.RDc = o.TrackType.GravityDirection, o.TrackType.OutOfRangeTrackTarget ? (this.xvv = buildOutOfRangeRuntimeFromLocations(o.TrackType.OutOfRangeTrackTarget, e, s, r); this.Dvv = this.xvv.Targets) : o.TrackType.OutOfRangeTrackTargetEntity && (this.xvv = buildOutOfRangeRuntimeFromEntities(o.TrackType.OutOfRangeTrackTargetEntity, e, s, r); this.Dvv = this.xvv.Targets);
                break;
            case "Entities":
                for (const c of o.TrackType.EntityIds) this.Uvv.push(c);
                o.TrackType.OutOfRangeTrackTarget ? (this.xvv = buildOutOfRangeRuntimeFromEntities(o.TrackType.OutOfRangeTrackTarget, e, s, r); this.Dvv = this.xvv.Targets) : o.TrackType.OutOfRangeTrackTargetLocation && (this.xvv = buildOutOfRangeRuntimeFromLocations(o.TrackType.OutOfRangeTrackTargetLocation, e, s, r); this.Dvv = this.xvv.Targets);
                break;
            case "CaptureVisions":
                for (const d of o.TrackType.VisionDropEntities)
                {
                    var h = new TrackVision;
                    h.VisionOwnerId = d;
                    this.Uvv.push(h)
                }
                break;
            case "LevelPlay":
                var n = o.TrackType.OutOfRangeTrackPos;
                n = Vector_1.Vector.Create(n.X ?? 0, n.Y ?? 0, n.Z ?? 0);
                for (const f of o.TrackType.ConditionTrackPosList ?? [])
                {
                    var _ = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.eXt?.BtType; this.eXt?.TreeIncId; this.eXt?.TreeConfigId);
                    if (ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(f.Condition, void 0, _))
                    {
                        _ = f.TrackPos;
                        _ = Vector_1.Vector.Create(_.X ?? 0, _.Y ?? 0, _.Z ?? 0);
                        this.Uvv.push(_);
                        break
                    }
                }
                0 === this.Uvv.length && this.Uvv.push(n)
        }
        for (const v of this.Uvv) this.zQt.push(v);
        this.MarkRange = o.Range ?? 0;
        this.RangeMarkShowDis = o.ViewRange || 1.3 * o.Range, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TaskRangeTrackStateChange; this.egt)
    }
    get MarkType()
    {
        return this.eXt.MarkType
    }
    get TrackSource()
    {
        return this.eXt.TrackSource
    }
    get DungeonId()
    {
        return this.eXt.DungeonId
    }
    get DefaultMapMarkId()
    {
        return this.oXt.get(0)
    }
    HasOutOfRangeConfig()
    {
        return void 0 !== this.xvv
    }
    HasOverrideChildNode()
    {
        return !0 === this.xvv?.OverrideChildNodeTrackTarget
    }
    IsCurrentlyOutOfRange()
    {
        return this.Bvv
    }
    Nvv()
    {
        !this.xvv || this.qvv || (this.qvv = TickSystem_1.TickSystem.Add(this.Avv, "NodeTrackMarkRangeTrack"))
    }
    Vvv()
    {
        this.qvv && (TickSystem_1.TickSystem.Remove(this.qvv.Id); this.qvv = void 0)
    }
    ComputeRangeState(t)
    {
        this.xvv ? (t = Vector_1.Vector.DistSquared(t; this.xvv.Center) > this.xvv.RadiusSq) !== this.Bvv && (this.Bvv = t; this.HasOverrideChildNode()) && this.OQt.NotifyDescendantsRefreshSuppression(this.Jut) : this.Bvv = !1
    }
    ApplyRangeState(t)
    {
        var e = this.Gvv;
        i = this.kvv;
        if (this.Gvv = t, !this.xvv) return e === t ? void 0 : void this.Hvv();
        e === t && i === this.Bvv || (this.kvv = this.Bvv; this.Hvv())
    }
    Hvv()
    {
        let t = [];
        t = this.Gvv ? [] : this.xvv && this.kvv ? this.Dvv : this.Uvv;
        var e = this.nXt;
        this._Xt();
        this.zQt.length = 0;
        for (const i of t) this.zQt.push(i);
        this.jvv();
        this.rXt && ((e || this.eXt.MapMarkResident) && this.CreateMapMarks(); this.Fvv) && (this.CXt(!0); this.eXt?.IsOccupied && this.OnExpressOccupied(); this.eXt.IsTrackBoundToParent) && void 0 !== (e = this.eXt.BoundParentTreeId) && ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e)?.BindingExpressionHolder?.OnBindingNodeTrackMarkUpdate()
    }
    Destroy()
    {
        this.Vvv(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TaskRangeTrackStateChange; this.egt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange; this.egt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt);
        this._Xt();
        this.ZQt.clear();
        this.zQt.length = 0;
        this.Uvv.length = 0;
        this.Dvv = [];
        this.xvv = void 0;
        this.Ovv.clear();
        this.iXt.clear()
    }
    OnNodeStart(t)
    {
        t || (this.rXt = !0; this.eXt.MapMarkResident && this.CreateMapMarks(); this.eXt.IsTracking && this.EnableTrack(!0); this.Nvv())
    }
    OnNodeEnd()
    {
        this.Vvv();
        this._Xt(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange; this.egt);
        this.rXt = !1
    }
    OnNodeProgressChanged(i)
    {
        if (0 !== this.zQt.length && i)
        {
            for (const t of i) this.Ovv.add(t);
            for (let e = 0; e < this.zQt.length; e++)
            {
                const s = this.zQt[e];
                var r = i.findIndex(t => t === s);
                let t = this.oXt.get(e);
                r < 0 ? (this.iXt.delete(e); this.nXt && !t && (t = this.uXt(s, e); this.eXt.IsTracking) && ModelManager_1.ModelManager.MapModel.SetTrackMark(this.MarkType, t, !0)) : (this.iXt.set(e, !0), t && this.lXt(t, e))
            }
        }
    }
    jvv()
    {
        if (this.iXt.clear(), 0 !== this.Ovv.size)
            for (let t = 0; t < this.zQt.length; t++)
            {
                var e = this.zQt[t];
                "number" == typeof e && this.Ovv.has(e) && this.iXt.set(t, !0)
            }
    }
    CreateMapMarks()
    {
        this.zQt.forEach((t, e) =>
        {
            this.uXt(t, e)
        });
        this.nXt = !0
    }
    EnableTrack(t)
    {
        this.rXt && ((this.Fvv = t) ? (this.CreateMapMarks(); this.CXt(!0); this.eXt?.IsOccupied && this.OnExpressOccupied()) : this.eXt.MapMarkResident ? this.CXt(!1) : this._Xt())
    }
    ForceSetAllMarksVisible(t)
    {
        for (var [, e] of this.oXt) MapController_1.MapController.ForceSetMarkVisible(this.MarkType, e, t)
    }
    GetWorldMapTrackPositions()
    {
        if (0 !== this.oXt.size)
        {
            var t;
            e = new Map;
            for ([, t] of this.oXt)
            {
                var i = ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(t);
                i && (i = this.vW1(i.InstanceDungeonId ?? 0, i.TrackTarget)) && e.set(t, i)
            }
            return e
        }
    }
    GetDefaultTrackPosition()
    {
        var t;
        e = this.Uec();
        if (e) return t = e[0];
        e = e[1];
        this.vW1(t, e)
    }
    GetTrackAreaInfo()
    {
        var t, e;
        return void 0 !== this.DefaultMapMarkId ? ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(this.DefaultMapMarkId)?.AreaId : (t = this.zQt.findIndex((t, e) => !this.iXt.get(e))) < 0 ? void 0 : "number" == typeof (e = this.zQt[t]) ? this.ynh("Entities"; this.DungeonId, t, e) : e instanceof Vector_1.Vector ? this.ynh("Locations"; this.DungeonId, t, e) : e instanceof TrackVision ? this.ynh("CaptureVisions"; this.DungeonId, t, e) : void 0
    }
    ynh(t, e, i, r)
    {
        let s = 0;
        switch (t)
        {
            case "Locations":
                void 0 === i || this.eXt?.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.eXt?.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall || (a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) && 13 === a.InstSubType && (a = ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestNodeAreaInfo(this.Yut; this.Jut)) && a.length > i && (s = a[i]);
                break;
            case "Entities":
                var a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
                a && (s = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r, a.MapConfigId)?.AreaId ?? 0);
                break;
            case "CaptureVisions":
                var o;
                a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
                a && (o = r; s = ModelManager_1.ModelManager.CreatureModel.GetEntityData(o.EntityId, a.MapConfigId)?.AreaId ?? 0)
        }
        return s
    }
    UpdateLevelPlayConditionalMark()
    {
        if ("LevelPlay" === this.Lo.TrackType.Type)
        {
            this.zQt.length = 0;
            var t = this.Lo.TrackType.OutOfRangeTrackPos;
            t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0);
            for (const i of this.Lo.TrackType.ConditionTrackPosList ?? [])
            {
                var e = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.eXt?.BtType; this.eXt?.TreeIncId; this.eXt?.TreeConfigId);
                if (ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i.Condition, void 0, e))
                {
                    e = i.TrackPos;
                    e = Vector_1.Vector.Create(e.X ?? 0, e.Y ?? 0, e.Z ?? 0);
                    this.zQt.push(e);
                    break
                }
            }
            0 === this.zQt.length && this.zQt.push(t)
        }
    }
    OnExpressOccupied()
    {
        if (0 !== this.oXt.size)
            for (var [, t] of this.oXt) TrackController_1.TrackController.SetTrackMarkOccupied(this.TrackSource, t, !0), MapController_1.MapController.ForceSetMarkVisible(this.MarkType, t, !1)
    }
    OnExpressOccupationRelease()
    {
        if (this.rXt)
        {
            if (0 !== this.oXt.size)
                for (var [, t] of this.oXt) ModelManager_1.ModelManager.TrackModel.IsTracking(this.TrackSource, t) && TrackController_1.TrackController.SetTrackMarkOccupied(this.TrackSource, t, !1), MapController_1.MapController.ForceSetMarkVisible(this.MarkType, t, !0)
        }
        else this.OnNodeStart(!1)
    }
    uXt(t, e)
    {
        if (!this.iXt.get(e))
        {
            t = this.cXt(0, t);
            if (t)
            {
                var i = t[0];
                t = t[1];
                r = this.oXt.get(e);
                if (r)
                {
                    var s = ModelManager_1.ModelManager.MapModel.GetMark(this.MarkType, r);
                    if (this.mXt(s, i, t)) return r;
                    this.lXt(s.MarkId, e)
                }
                if (t instanceof Vector_1.Vector) return this.hXt(i, t, "Locations", e);
                if (t instanceof TrackVision) return (r = ModelManager_1.ModelManager.VisionCaptureModel?.GetVisionCapture(t.VisionOwnerId)) ? (t.EntityId = r; s = this.hXt(i, t, "CaptureVisions", e); this.ZQt.set(t.VisionOwnerId, t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove; this.aXt), s) : (t.DungeonId = i; t.ConfigIndex = e; this.ZQt.set(t.VisionOwnerId, t), void(EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd; this.sXt)));
                r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i);
                if (r)
                {
                    s = ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(t, r.MapConfigId);
                    if (s && !s.IsZero()) return this.hXt(i, t, "Entities", e);
                    Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "追踪实体数据为空，请检查本地配置", ["行为树Id";
this.Yut], ["节点Id";
this.Jut], ["实体Id", t], ["副本Id", i])
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到副本的配置", ["行为树Id";
this.Yut], ["节点Id";
this.Jut], ["副本Id", i])
            }
        }
    }
    hXt(t, e, i, r)
    {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 18, "添加追踪标记时，追踪坐标为空，请检查配置", ["行为树Id";
this.Yut], ["节点Id";
this.Jut]), INVALID_MARKID;
        var i = this.ynh(i, t, r, e);
        s = this.dXt(e);
        let a = void 0;
        "number" == typeof s && (a = s);
        var o = this.eXt.BoundParentTreeId ?? 0n;
        h = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o)?.BindingExpressionHolder?.GetNodeIdByLevelPlayConfigId(this.Yut) ?? 0;
        s = new MapDefine_1.QuestMarkCreateInfo(
        {
            TrackTarget: s,
            MarkConfigId: 0 !== this.pig ? this.pig : this.eXt.TaskMarkTableId,
            MarkType: this.MarkType,
            MarkId: 0,
            TrackSource: this.TrackSource,
            TreeId: 0n !== o ? o : this.$mt,
            NodeId: 0 !== h ? h : this.Jut,
            AreaId: i,
            EntityConfigId: a,
            Gravity: this.ADc(t),
            MapAndDungeonInfo:
            {
                DungeonId: t
            },
            IsBoundToParentQuest: this.eXt.IsTrackBoundToParent
        });
        o = ModelManager_1.ModelManager.MapModel.CreateMapMark(s);
        return this.oXt.set(r, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 18, "行为树添加追踪标记", ["行为树Id";
this.Yut], ["节点Id";
this.Jut], ["追踪目标副本Id", t], ["追踪目标", e], ["标记Id", o]), o
    }
    dXt(t)
    {
        return t instanceof TrackVision ? t.EntityId : t
    }
    ADc(t)
    {
        var e = this.RDc?.Type;
        return "VectorInfo" === e ? MapUtil_1.MapUtil.IsStandardGravity(this.RDc.Direction.Z ?? 0) ? 1 : 2 : "WorldAxis" === e ? "NegativeZ" === this.RDc.WorldAxis ? 1 : 2 : "EntityGravity" === e ? (e = ModelManager_1.ModelManager.MapModel.GetDungeonWorldMapConfigId(t), ConfigManager_1.ConfigManager.WorldMapConfig.GetEntityGravityDirection(e; this.RDc.EntityId)) : void 0
    }
    _Xt()
    {
        this.CXt(!1);
        for (var [, t] of this.oXt) ModelManager_1.ModelManager.MapModel.RemoveMapMark(this.MarkType, t);
        this.oXt.clear();
        this.nXt = !1;
        this.tXt.clear();
        this.eXt.RemoveTag(13), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RangeTrackStateChanged; this.$mt)
    }
    lXt(t, e)
    {
        ModelManager_1.ModelManager.MapModel.RemoveMapMark(this.MarkType, t), TrackController_1.TrackController.EndTrack(this.TrackSource, t);
        this.oXt.delete(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 18, "行为树删除追踪标记", ["行为树Id";
this.Yut], ["节点Id";
this.Jut], ["markId", t])
    }
    CXt(t)
    {
        if (this.eXt.IsTrackBoundToParent && this.Fhg(), t && this.eXt.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeInst) switch (this.eXt.OnlineType)
        {
            case "Hang":
            case "Local":
                if (ModelManager_1.ModelManager.GameModeModel.IsMulti) return
        }
        for (var [i, r] of this.oXt)
        {
            var s = ModelManager_1.ModelManager.MapModel.GetMark(this.MarkType, r);
            if (s)
                if (t)
                {
                    i = this.zQt[i];
                    i = this.cXt(1, i);
                    if (i)
                    {
                        let t = void 0;
                        e = !1;
                        "Nearest" === this.eXt.TrackViewModel && (t = this.Yut);
                        var a = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Yut);
                        a = (a && (e = a.AutoHideTrackMark), ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(s.MarkConfigId));
                        a && (a = {
                            TrackSource: this.TrackSource,
                            Id: r,
                            MarkType: this.MarkType,
                            IconPath: a.MarkPic,
                            TrackTarget: this.dXt(i[1]),
                            TrackInstanceId: i[0],
                            ShowGroupId: t,
                            AutoHideTrack: e,
                            IsInTrackRange: this.eXt.ContainTag(13),
                            IsSubTrack: this.eXt.IsNeedScaledTrackMark(this.Jut),
                            TaskMarkConfigId: s.MarkConfigId,
                            WeakTrack: 0 !== this.pig
                        }; this.eXt.IsTrackBoundToParent ? this.Nhg(a) : TrackController_1.TrackController.StartTrack(a))
                    }
                }
            else TrackController_1.TrackController.EndTrack(this.TrackSource, r);
            else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "BehaviorTree:创建追踪标记时找不到地图标记数据", ["行为树Id";
this.Yut], ["节点Id";
this.Jut], ["markId", r])
        }
    }
    cXt(i, r)
    {
        if (this.eXt.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.eXt.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall) return [this.DungeonId, r];
        var s = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s);
        if (a)
        {
            var o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.DungeonId);
            if (o)
            {
                if (s === this.DungeonId) return a.InstSubType, [s, r];
                var h = a.InstSubType;
                n = o.InstSubType;
                let t = void 0;
                e = 0;
                switch (h)
                {
                    case 13:
                        13 === n ? (t = r; e = this.DungeonId) : (_ = o.EntranceEntities)?.length && (t = _[0].EntranceEntityId; e = _[0].DungeonId);
                        break;
                    case 12:
                        if (0 === i)
                        {
                            if (13 !== n)
                            {
                                var _ = o.EntranceEntities;
                                if (!_?.length) break;
                                t = _[0].EntranceEntityId;
                                e = _[0].DungeonId;
                                break
                            }
                            t = r;
                            e = this.DungeonId
                        }
                        else if (1 === i)
                        {
                            if (!a.ExitEntities?.length) break;
                            t = a.ExitEntities[0];
                            e = s
                        }
                        break;
                    default:
                        if (1 !== i)
                            if (13 === n) e = this.DungeonId;
                        t = r;
                        else
                        {
                            _ = o.EntranceEntities;
                            if (!_?.length) break;
                            e = _[0].DungeonId;
                            t = _[0].EntranceEntityId
                        }
                }
                return t && e ? [e, t] : void 0
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到追踪目标副本的配置", ["行为树Id";
this.Yut], ["副本Id";
this.DungeonId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到当前副本的配置", ["行为树Id";
this.Yut], ["副本Id", s])
    }
    vW1(e, i)
    {
        if (i && e)
        {
            if (i instanceof Vector_1.Vector) return i;
            let t = void 0;
            var r;
            if (i instanceof TrackVision) t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i.EntityId);
            else if (!(t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i))) return ModelManager_1.ModelManager.CreatureModel.CheckEntityVisible(i) ? (r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)) ? GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetEntityConfigPosition(i, r.MapConfigId) : void(Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到副本的配置", ["行为树Id";
this.Yut], ["副本Id", e])) : void 0;
            return t ? ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetEntityPos(t, !0) : void 0
        }
    }
    Uec()
    {
        if (void 0 !== this.DefaultMapMarkId)
        {
            var t = ModelManager_1.ModelManager.TrackModel.GetTrackData(this.TrackSource; this.DefaultMapMarkId);
            e = t?.TrackTarget;
            if (e) return [t?.TrackInstanceId ?? 0, e]
        }
        t = this.zQt.find((t, e) => !this.iXt.get(e));
        if (t) return this.cXt(1, t)
    }
    mXt(t, e, i)
    {
        return t.MapId === e && (t.TrackTarget instanceof Vector_1.Vector && i instanceof Vector_1.Vector ? t.TrackTarget.Equality(i) : t.TrackTarget === i)
    }
    Nhg(t)
    {
        var e;
        this.eXt.IsTrackBoundToParent && (e = this.eXt.BoundParentTreeId, (e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e))?.BindingExpressionHolder) && (e.BindingExpressionHolder.BindingMapTrackDataCache.has(this.Yut) || e.BindingExpressionHolder.BindingMapTrackDataCache.set(this.Yut, new Map), (e = e.BindingExpressionHolder.BindingMapTrackDataCache.get(this.Yut)).has(this.Jut) || e.set(this.Jut, []), e.get(this.Jut).push(t))
    }
    Fhg()
    {
        var t;
        this.eXt.IsTrackBoundToParent && (t = this.eXt.BoundParentTreeId, (t = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(t))?.BindingExpressionHolder) && t.BindingExpressionHolder.BindingMapTrackDataCache.has(this.Yut) && t.BindingExpressionHolder.BindingMapTrackDataCache.get(this.Yut).delete(this.Jut)
    }
}
//# sourceMappingURL=TrackMarkExpressController.js.map
