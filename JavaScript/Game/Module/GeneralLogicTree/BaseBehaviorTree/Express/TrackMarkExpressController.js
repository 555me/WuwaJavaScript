"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackMarkExpressController = exports.TrackVision = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    MapController_1 = require("../../../Map/Controller/MapController"),
    MapDefine_1 = require("../../../Map/MapDefine"),
    MapUtil_1 = require("../../../Map/MapUtil"),
    TrackController_1 = require("../../../Track/TrackController"),
    GeneralLogicTreeUtil_1 = require("../../GeneralLogicTreeUtil"),
    INVALID_MARKID = 0;
class TrackVision {
    constructor() {
        this.VisionOwnerId = 0, this.DungeonId = 0, this.ConfigIndex = 0, this.EntityId = 0
    }
}
exports.TrackVision = TrackVision;
class TrackMarkExpressController {
    constructor(e) {
        this.Yre = e, this.JQt = new Map
    }
    Clear() {
        for (var [, e] of this.JQt) e.Destroy();
        this.JQt.clear()
    }
    GetNodeTrackMarkCreator(e) {
        return this.JQt.get(e)
    }
    GetAllTrackMarkCreator() {
        return this.JQt
    }
    EnableTrack(e) {
        for (var [, t] of this.JQt) t.EnableTrack(e)
    }
    CreateMapMarks() {
        for (var [, e] of this.JQt) e.CreateMapMarks()
    }
    UpdateLevelPlayConditionalMarks() {
        for (var [, e] of this.JQt) e.UpdateLevelPlayConditionalMark()
    }
    UpdateOnNodeStatusChange(e, t, i) {
        var r = t.TrackTarget;
        if (r) switch (i) {
            case Protocol_1.Aki.Protocol.BNs._5n:
                "ChildQuest" !== t.NodeType && t.ContainTag(0) && this.pY1(t.NodeId, e, r, e.IsOccupied);
                break;
            case Protocol_1.Aki.Protocol.BNs.Proto_CompletedSuccess:
            case Protocol_1.Aki.Protocol.BNs.Proto_CompletedFailed:
                this.vY1(t.NodeId);
                break;
            case Protocol_1.Aki.Protocol.BNs.Proto_Destroy:
                this.yY1(t.NodeId)
        }
    }
    UpdateOnChildQuestNodeStatusChange(e, t, i) {
        var r = e.TrackTarget;
        r && (t && (t = this.Yre.IsOccupied, this.pY1(e.NodeId, this.Yre, r, t)), i) && this.vY1(e.NodeId)
    }
    OnBtApplyExpressionOccupation(e) {
        if (!e)
            for (var [, t] of this.JQt) t.OnExpressOccupied()
    }
    OnBtReleaseExpressionOccupation(e) {
        if (!e)
            for (var [, t] of this.JQt) t.OnExpressOccupationRelease()
    }
    OnSuspend(e) {
        this.OnBtApplyExpressionOccupation(!1)
    }
    OnCancelSuspend() {
        this.Yre.IsOccupied || this.OnBtReleaseExpressionOccupation(!1)
    }
    pY1(e, t, i, r) {
        this.SY1(e, t, i)
            .OnNodeStart(r)
    }
    vY1(e) {
        this.GetNodeTrackMarkCreator(e)
            ?.OnNodeEnd(), this.yY1(e)
    }
    SY1(e, t, i) {
        var r = this.GetNodeTrackMarkCreator(e);
        if (r) return r;
        let s = 0;
        r = t.GetNode(e), "ChildQuest" === r?.NodeType && r.CustomTrackIconId && (s = r.CustomTrackIconId), r =
            new NodeTrackMark(t, t.TreeIncId, t.TreeConfigId, e, s, i);
        return this.JQt.set(e, r), r
    }
    yY1(e) {
        this.GetNodeTrackMarkCreator(e)
            ?.Destroy(), this.JQt.delete(e)
    }
}
exports.TrackMarkExpressController = TrackMarkExpressController;
class NodeTrackMark {
    constructor(e, t, i, r, s, a) {
        switch (this.eXt = e, this.$mt = t, this.Yut = i, this.Jut = r, this.pig = s, this.Lo = a, this.MarkRange =
            0, this.RangeMarkShowDis = 0, this.zQt = [], this.RDc = void 0, this.ZQt = new Map, this.tXt = new Map,
            this.iXt = new Map, this.oXt = new Map, this.rXt = !1, this.nXt = !1, this.sXt = (e, t) => {
                this.ZQt.size && (e = this.ZQt.get(e)) && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                        .OnSceneItemVisionCaptureRemove, this.aXt) || EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt), this.eXt
                    ?.IsOccupied || this.eXt?.IsTracking && (e.EntityId = t, t = this.hXt(e.DungeonId, e,
                        "CaptureVisions", e.ConfigIndex), ModelManager_1.ModelManager.MapModel.SetTrackMark(
                        this.MarkType, t, !0)))
            }, this.aXt = e => {
                var t;
                this.ZQt.size && (t = this.ZQt.get(e)) && (this.ZQt.delete(e), this.ZQt.size || (EventSystem_1
                        .EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt) ||
                        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                            .OnSceneItemVisionCaptureRemove, this.aXt), EventSystem_1.EventSystem.Has(
                            EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd, this.sXt)) || EventSystem_1
                    .EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd, this.sXt), e =
                    this.oXt.get(t.ConfigIndex), this.iXt.set(t.ConfigIndex, !0), e) && this.lXt(e, t
                    .ConfigIndex)
            }, this.egt = (e, t, i, r, s) => {
                t === this.$mt && i === this.Jut && (this.tXt.set(r, s), this.DefaultMapMarkId ? (i = this.tXt.get(
                    this.DefaultMapMarkId)) !== this.eXt.ContainTag(13) && (i ? this.eXt.AddTag(13) : this
                    .eXt.RemoveTag(13), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .RangeTrackStateChanged, t)) : this.eXt.RemoveTag(13))
            }, a.TrackType.Type) {
            case "Locations":
                for (const _ of a.TrackType.Locations) this.zQt.push(Vector_1.Vector.Create(_.X ?? 0, _.Y ?? 0, _
                    .Z ?? 0));
                this.RDc = a.TrackType.GravityDirection;
                break;
            case "Entities":
                for (const l of a.TrackType.EntityIds) this.zQt.push(l);
                break;
            case "CaptureVisions":
                for (const c of a.TrackType.VisionDropEntities) {
                    var o = new TrackVision;
                    o.VisionOwnerId = c, this.zQt.push(o)
                }
                break;
            case "LevelPlay":
                var n = a.TrackType.OutOfRangeTrackPos,
                    n = Vector_1.Vector.Create(n.X ?? 0, n.Y ?? 0, n.Z ?? 0);
                for (const f of a.TrackType.ConditionTrackPosList ?? []) {
                    var h = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.eXt?.BtType, this.eXt
                        ?.TreeIncId, this.eXt?.TreeConfigId);
                    if (ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(f.Condition,
                            void 0, h)) {
                        h = f.TrackPos, h = Vector_1.Vector.Create(h.X ?? 0, h.Y ?? 0, h.Z ?? 0);
                        this.zQt.push(h);
                        break
                    }
                }
                0 === this.zQt.length && this.zQt.push(n)
        }
        this.MarkRange = a.Range ?? 0, this.RangeMarkShowDis = a.ViewRange || 1.3 * a.Range, EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt)
    }
    get MarkType() {
        return this.eXt.MarkType
    }
    get TrackSource() {
        return this.eXt.TrackSource
    }
    get DungeonId() {
        return this.eXt.DungeonId
    }
    get DefaultMapMarkId() {
        return this.oXt.get(0)
    }
    Destroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd, this.sXt) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd, this.sXt), this._Xt(), this
            .ZQt.clear(), this.zQt.length = 0
    }
    OnNodeStart(e) {
        e || (this.rXt = !0, this.eXt.MapMarkResident && this.CreateMapMarks(), this.eXt.IsTracking && this
            .EnableTrack(!0))
    }
    OnNodeEnd() {
        this._Xt(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt),
            this.rXt = !1
    }
    OnNodeProgressChanged(i) {
        if (0 !== this.zQt.length && i)
            for (let t = 0; t < this.zQt.length; t++) {
                const s = this.zQt[t];
                var r = i.findIndex(e => e === s);
                let e = this.oXt.get(t);
                r < 0 ? (this.iXt.delete(t), this.nXt && !e && (e = this.uXt(s, t), this.eXt.IsTracking) &&
                    ModelManager_1.ModelManager.MapModel.SetTrackMark(this.MarkType, e, !0)) : (this.iXt.set(t,
                    !0), e && this.lXt(e, t))
            }
    }
    CreateMapMarks() {
        this.zQt.forEach((e, t) => {
            this.uXt(e, t)
        }), this.nXt = !0
    }
    EnableTrack(e) {
        this.rXt && (e ? (this.CreateMapMarks(), this.CXt(!0), this.eXt?.IsOccupied && this.OnExpressOccupied()) :
            this.eXt.MapMarkResident ? this.CXt(!1) : this._Xt())
    }
    ForceSetAllMarksVisible(e) {
        for (var [, t] of this.oXt) MapController_1.MapController.ForceSetMarkVisible(this.MarkType, t, e)
    }
    GetWorldMapTrackPositions() {
        if (0 !== this.oXt.size) {
            var e, t = new Map;
            for ([, e] of this.oXt) {
                var i = ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(e);
                i && (i = this.vW1(i.InstanceDungeonId ?? 0, i.TrackTarget)) && t.set(e, i)
            }
            return t
        }
    }
    GetDefaultTrackPosition() {
        var e, t = this.Uec();
        if (t) return e = t[0], t = t[1], this.vW1(e, t)
    }
    GetTrackAreaInfo() {
        var e, t;
        return void 0 !== this.DefaultMapMarkId ? ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(this
                .DefaultMapMarkId)
            ?.AreaId : (e = this.zQt.findIndex((e, t) => !this.iXt.get(t))) < 0 ? void 0 : "number" == typeof (t =
                this.zQt[e]) ? this.ynh("Entities", this.DungeonId, e, t) : t instanceof Vector_1.Vector ? this.ynh(
                "Locations", this.DungeonId, e, t) : t instanceof TrackVision ? this.ynh("CaptureVisions", this
                .DungeonId, e, t) : void 0
    }
    ynh(e, t, i, r) {
        let s = 0;
        switch (e) {
            case "Locations":
                void 0 === i || this.eXt?.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.eXt
                    ?.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall || (a = ConfigManager_1
                        .ConfigManager.InstanceDungeonConfig.GetConfig(t)) && 13 === a.InstSubType && (a =
                        ConfigManager_1.ConfigManager.QuestNewConfig.GetQuestNodeAreaInfo(this.Yut, this.Jut)) && a
                    .length > i && (s = a[i]);
                break;
            case "Entities":
                var a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t);
                a && (s = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r, a.MapConfigId)
                    ?.AreaId ?? 0);
                break;
            case "CaptureVisions":
                var o, a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t);
                a && (o = r, s = ModelManager_1.ModelManager.CreatureModel.GetEntityData(o.EntityId, a.MapConfigId)
                    ?.AreaId ?? 0)
        }
        return s
    }
    UpdateLevelPlayConditionalMark() {
        if ("LevelPlay" === this.Lo.TrackType.Type) {
            this.zQt.length = 0;
            var e = this.Lo.TrackType.OutOfRangeTrackPos,
                e = Vector_1.Vector.Create(e.X ?? 0, e.Y ?? 0, e.Z ?? 0);
            for (const i of this.Lo.TrackType.ConditionTrackPosList ?? []) {
                var t = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.eXt?.BtType, this.eXt
                    ?.TreeIncId, this.eXt?.TreeConfigId);
                if (ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i.Condition,
                        void 0, t)) {
                    t = i.TrackPos, t = Vector_1.Vector.Create(t.X ?? 0, t.Y ?? 0, t.Z ?? 0);
                    this.zQt.push(t);
                    break
                }
            }
            0 === this.zQt.length && this.zQt.push(e)
        }
    }
    OnExpressOccupied() {
        if (0 !== this.oXt.size)
            for (var [, e] of this.oXt) TrackController_1.TrackController.SetTrackMarkOccupied(this.TrackSource, e,
                !0), MapController_1.MapController.ForceSetMarkVisible(this.MarkType, e, !1)
    }
    OnExpressOccupationRelease() {
        if (this.rXt) {
            if (0 !== this.oXt.size)
                for (var [, e] of this.oXt) ModelManager_1.ModelManager.TrackModel.IsTracking(this.TrackSource,
                    e) && TrackController_1.TrackController.SetTrackMarkOccupied(this.TrackSource, e, !1),
                    MapController_1.MapController.ForceSetMarkVisible(this.MarkType, e, !0)
        } else this.OnNodeStart(!1)
    }
    uXt(e, t) {
        if (!this.iXt.get(t)) {
            e = this.cXt(0, e);
            if (e) {
                var i = e[0],
                    e = e[1],
                    r = this.oXt.get(t);
                if (r) {
                    var s = ModelManager_1.ModelManager.MapModel.GetMark(this.MarkType, r);
                    if (this.mXt(s, i, e)) return r;
                    this.lXt(s.MarkId, t)
                }
                if (e instanceof Vector_1.Vector) return this.hXt(i, e, "Locations", t);
                if (e instanceof TrackVision) return (r = ModelManager_1.ModelManager.VisionCaptureModel
                        ?.GetVisionCapture(e.VisionOwnerId)) ? (e.EntityId = r, s = this.hXt(i, e,
                            "CaptureVisions", t), this.ZQt.set(e.VisionOwnerId, e), EventSystem_1.EventSystem
                        .Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt) || EventSystem_1
                        .EventSystem.Add(EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt), s
                        ) : (e.DungeonId = i, e.ConfigIndex = t, this.ZQt.set(e.VisionOwnerId, e), void(
                        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd,
                            this.sXt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                            .OnSceneItemVisionCaptureAdd, this.sXt)));
                r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i);
                if (r) {
                    s = ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(e, r.MapConfigId);
                    if (s && !s.IsZero()) return this.hXt(i, e, "Entities", t);
                    Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "追踪实体数据为空，请检查本地配置", ["行为树Id",
                        this.Yut
                    ], ["节点Id", this.Jut], ["实体Id", e], ["副本Id", i])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18,
                    "GeneralLogicTree：找不到副本的配置", ["行为树Id", this.Yut], ["节点Id", this.Jut], ["副本Id", i])
            }
        }
    }
    hXt(e, t, i, r) {
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Quest", 18, "添加追踪标记时，追踪坐标为空，请检查配置", ["行为树Id", this
            .Yut
        ], ["节点Id", this.Jut]), INVALID_MARKID;
        var i = this.ynh(i, e, r, t),
            s = this.dXt(t);
        let a = void 0;
        "number" == typeof s && (a = s);
        var o = this.eXt.BoundParentTreeId ?? 0n,
            n = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(o)
            ?.BindingExpressionHolder?.GetNodeIdByLevelPlayConfigId(this.Yut) ?? 0,
            s = new MapDefine_1.QuestMarkCreateInfo({
                TrackTarget: s,
                MarkConfigId: 0 !== this.pig ? this.pig : this.eXt.TaskMarkTableId,
                MarkType: this.MarkType,
                MarkId: 0,
                TrackSource: this.TrackSource,
                TreeId: 0n !== o ? o : this.$mt,
                NodeId: 0 !== n ? n : this.Jut,
                AreaId: i,
                EntityConfigId: a,
                Gravity: this.ADc(e),
                MapAndDungeonInfo: {
                    DungeonId: e
                },
                IsBoundToParentQuest: this.eXt.IsTrackBoundToParent
            }),
            o = ModelManager_1.ModelManager.MapModel.CreateMapMark(s);
        return this.oXt.set(r, o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 18, "行为树添加追踪标记", ["行为树Id", this
            .Yut
        ], ["节点Id", this.Jut], ["追踪目标副本Id", e], ["追踪目标", t], ["标记Id", o]), o
    }
    dXt(e) {
        return e instanceof TrackVision ? e.EntityId : e
    }
    ADc(e) {
        var t = this.RDc?.Type;
        return "VectorInfo" === t ? MapUtil_1.MapUtil.IsStandardGravity(this.RDc.Direction.Z ?? 0) ? 1 : 2 :
            "WorldAxis" === t ? "NegativeZ" === this.RDc.WorldAxis ? 1 : 2 : "EntityGravity" === t ? (t =
                ModelManager_1.ModelManager.MapModel.GetDungeonWorldMapConfigId(e), ConfigManager_1.ConfigManager
                .WorldMapConfig.GetEntityGravityDirection(t, this.RDc.EntityId)) : void 0
    }
    _Xt() {
        this.CXt(!1);
        for (var [, e] of this.oXt) ModelManager_1.ModelManager.MapModel.RemoveMapMark(this.MarkType, e);
        this.oXt.clear(), this.nXt = !1, this.tXt.clear(), this.eXt.RemoveTag(13), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RangeTrackStateChanged, this.$mt)
    }
    lXt(e, t) {
        ModelManager_1.ModelManager.MapModel.RemoveMapMark(this.MarkType, e), TrackController_1.TrackController
            .EndTrack(this.TrackSource, e), this.oXt.delete(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Quest", 18,
                "行为树删除追踪标记", ["行为树Id", this.Yut], ["节点Id", this.Jut], ["markId", e])
    }
    CXt(e) {
        if (this.eXt.IsTrackBoundToParent && this.Fhg(), e && this.eXt.BtType === Protocol_1.Aki.Protocol.hps
            .Proto_BtTypeInst) switch (this.eXt.OnlineType) {
            case "Hang":
            case "Local":
                if (ModelManager_1.ModelManager.GameModeModel.IsMulti) return
        }
        for (var [i, r] of this.oXt) {
            var s = ModelManager_1.ModelManager.MapModel.GetMark(this.MarkType, r);
            if (s)
                if (e) {
                    i = this.zQt[i], i = this.cXt(1, i);
                    if (i) {
                        let e = void 0,
                            t = !1;
                        "Nearest" === this.eXt.TrackViewModel && (e = this.Yut);
                        var a = ModelManager_1.ModelManager.QuestNewModel.GetQuest(this.Yut),
                            a = (a && (t = a.AutoHideTrackMark), ConfigManager_1.ConfigManager.MapConfig
                                .GetTaskMarkConfig(s.MarkConfigId));
                        a && (a = {
                                TrackSource: this.TrackSource,
                                Id: r,
                                MarkType: this.MarkType,
                                IconPath: a.MarkPic,
                                TrackTarget: this.dXt(i[1]),
                                TrackInstanceId: i[0],
                                ShowGroupId: e,
                                AutoHideTrack: t,
                                IsInTrackRange: this.eXt.ContainTag(13),
                                IsSubTrack: this.eXt.IsNeedScaledTrackMark(this.Jut),
                                TaskMarkConfigId: s.MarkConfigId,
                                WeakTrack: 0 !== this.pig
                            }, this.eXt.IsTrackBoundToParent ? this.Nhg(a) : TrackController_1.TrackController
                            .StartTrack(a))
                    }
                } else TrackController_1.TrackController.EndTrack(this.TrackSource, r);
            else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "BehaviorTree:创建追踪标记时找不到地图标记数据",
                ["行为树Id", this.Yut], ["节点Id", this.Jut], ["markId", r])
        }
    }
    cXt(i, r) {
        if (this.eXt.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.eXt.BtType !== Protocol_1.Aki
            .Protocol.hps.Proto_BtTypeRecall) return [this.DungeonId, r];
        var s = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            a = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s);
        if (a) {
            var o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(this.DungeonId);
            if (o) {
                if (s === this.DungeonId) return a.InstSubType, [s, r];
                var n = a.InstSubType,
                    h = o.InstSubType;
                let e = void 0,
                    t = 0;
                switch (n) {
                    case 13:
                        13 === h ? (e = r, t = this.DungeonId) : (_ = o.EntranceEntities)
                            ?.length && (e = _[0].EntranceEntityId, t = _[0].DungeonId);
                        break;
                    case 12:
                        if (0 === i) {
                            if (13 !== h) {
                                var _ = o.EntranceEntities;
                                if (!_?.length) break;
                                e = _[0].EntranceEntityId, t = _[0].DungeonId;
                                break
                            }
                            e = r, t = this.DungeonId
                        } else if (1 === i) {
                            if (!a.ExitEntities?.length) break;
                            e = a.ExitEntities[0], t = s
                        }
                        break;
                    default:
                        if (1 !== i)
                            if (13 === h) t = this.DungeonId, e = r;
                            else {
                                _ = o.EntranceEntities;
                                if (!_?.length) break;
                                t = _[0].DungeonId, e = _[0].EntranceEntityId
                            }
                }
                return e && t ? [t, e] : void 0
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到追踪目标副本的配置", [
                "行为树Id", this.Yut
            ], ["副本Id", this.DungeonId])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18, "GeneralLogicTree：找不到当前副本的配置", [
            "行为树Id", this.Yut
        ], ["副本Id", s])
    }
    vW1(t, i) {
        if (i && t) {
            if (i instanceof Vector_1.Vector) return i;
            let e = void 0;
            var r;
            if (i instanceof TrackVision) e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i.EntityId);
            else if (!(e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i))) return ModelManager_1
                .ModelManager.CreatureModel.CheckEntityVisible(i) ? (r = ConfigManager_1.ConfigManager
                    .InstanceDungeonConfig.GetConfig(t)) ? GeneralLogicTreeUtil_1.GeneralLogicTreeUtil
                .GetEntityConfigPosition(i, r.MapConfigId) : void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "GeneralLogicTree", 18, "GeneralLogicTree：找不到副本的配置", ["行为树Id", this.Yut], ["副本Id", t])) :
                void 0;
            return e ? ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetEntityPos(e, !0) : void 0
        }
    }
    Uec() {
        if (void 0 !== this.DefaultMapMarkId) {
            var e = ModelManager_1.ModelManager.TrackModel.GetTrackData(this.TrackSource, this.DefaultMapMarkId),
                t = e?.TrackTarget;
            if (t) return [e?.TrackInstanceId ?? 0, t]
        }
        e = this.zQt.find((e, t) => !this.iXt.get(t));
        if (e) return this.cXt(1, e)
    }
    mXt(e, t, i) {
        return e.MapId === t && (e.TrackTarget instanceof Vector_1.Vector && i instanceof Vector_1.Vector ? e
            .TrackTarget.Equality(i) : e.TrackTarget === i)
    }
    Nhg(e) {
        var t;
        this.eXt.IsTrackBoundToParent && (t = this.eXt.BoundParentTreeId, (t = ModelManager_1.ModelManager
                .GeneralLogicTreeModel.GetBehaviorTree(t))
            ?.BindingExpressionHolder) && (t.BindingExpressionHolder.BindingMapTrackDataCache.has(this.Yut) || t
            .BindingExpressionHolder.BindingMapTrackDataCache.set(this.Yut, new Map), (t = t
                .BindingExpressionHolder.BindingMapTrackDataCache.get(this.Yut))
            .has(this.Jut) || t.set(this.Jut, []), t.get(this.Jut)
            .push(e))
    }
    Fhg() {
        var e;
        this.eXt.IsTrackBoundToParent && (e = this.eXt.BoundParentTreeId, (e = ModelManager_1.ModelManager
                    .GeneralLogicTreeModel.GetBehaviorTree(e))
                ?.BindingExpressionHolder) && e.BindingExpressionHolder.BindingMapTrackDataCache.has(this.Yut) && e
            .BindingExpressionHolder.BindingMapTrackDataCache.get(this.Yut)
            .delete(this.Jut)
    }
}
//# sourceMappingURL=TrackMarkExpressController.js.map
