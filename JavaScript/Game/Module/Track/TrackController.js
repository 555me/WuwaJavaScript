"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MapDebugger_1 = require("../Map/Mark/Debug/MapDebugger");
class TrackController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterNearbyTrackRange, this.gRo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveNearbyTrackRange, this.fRo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSceneItemNearbyTrackingEnd, this.fRo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveNearbyTrack, this.fRo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange, this.o1m), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnLevelPlayStateChange, this.mIe), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterNearbyTrackRange, this.gRo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveNearbyTrackRange, this.fRo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSceneItemNearbyTrackingEnd, this.fRo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveNearbyTrack, this.fRo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange, this.o1m), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnLevelPlayStateChange, this.mIe), !0
    }
    static StartTrack(e, r = !0) {
        return !!e && (ModelManager_1.ModelManager.WorldMapModel.EnableDebug ? MapDebugger_1.MapDebugger
            .PrintTrackDataInfo("追踪控制器.开始追踪:", e) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Track", 63,
                "开始追踪:", ["追踪类型:", e.TrackSource], ["追踪Id:", e.Id], ["追踪目标:", e.TrackTarget], ["追踪数据:", e]),
            e.IsSubTrack = r, ModelManager_1.ModelManager.TrackModel.AddTrackData(e), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.TrackMark, e), !0)
    }
    static EndTrack(e, r) {
        var t = ModelManager_1.ModelManager.TrackModel.GetTrackData(e, r);
        return !!t && (ModelManager_1.ModelManager.WorldMapModel.EnableDebug ? MapDebugger_1.MapDebugger
            .PrintTrackDataInfo("追踪控制器.取消追踪:", t) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Track", 63,
                "取消追踪:", ["追踪类型:", t.TrackSource], ["追踪Id:", t.Id], ["追踪目标:", t.TrackTarget], ["追踪数据:", t]),
            ModelManager_1.ModelManager.TrackModel.RemoveTrackData(e, r), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.UnTrackMark, t), !0)
    }
    static SetTrackMarkOccupied(e, r, t) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetTrackMarkOccupied, e, r, t)
    }
    static SetInteractSpotOccupied(e, r, t) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetInteractSpotOccupied, e, r, t)
    }
    static Ahf() {
        var e, r, t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.Id;
        !t || !(e = ModelManager_1.ModelManager.MapModel.GetCurTrackMark()) || 12 === e.MarkType || !(e =
            ModelManager_1.ModelManager.TrackModel.GetTrackData(2, e.MarkId)) || (r = ModelManager_1
            .ModelManager.MapModel.GetDynamicMarkInfoById(e.Id)) && r.InstanceDungeonId !== t || (r =
            ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.Id)) && r.InstanceDungeonId !== t || (e
            .TrackTarget instanceof UE.Actor ? e.TrackTarget.IsValid() || this.EndTrack(2, e.Id) :
            "number" == typeof e.TrackTarget && ConfigManager_1.ConfigManager.MapConfig
            .GetEntityConfigByMapIdAndEntityId(ModelManager_1.ModelManager.GameModeModel.MapId, e
                .TrackTarget) || this.EndTrack(2, e.Id))
    }
}
exports.TrackController = TrackController, (_a = TrackController)
    .gRo = r => {
        if (r) {
            var t = r.GetComponent(174);
            if (t?.Valid && "Compass" !== t.TrackConfigType) {
                var n = r.GetComponent(1)
                    .CreatureData.GetPbEntityInitData(),
                    a = (0, IComponent_1.getComponent)(n.ComponentsData, "InteractComponent"),
                    e = r.GetComponent(212);
                if (!e || !e.HasTag(1196894179)) {
                    let e = 3;
                    a && (e = a.Range / 100), TrackController.StartTrack({
                        TrackSource: 3,
                        Id: r.Id,
                        IconPath: t?.IconPath ?? "",
                        TrackHideDis: e,
                        TrackTarget: ControllerHolder_1.ControllerHolder.CharacterController.GetActorByEntity(
                            r),
                        TrackType: t.TrackType,
                        Offset: t.IconOffset,
                        IsSubTrack: !1,
                        AreaId: n?.AreaId
                    })
                }
            }
        }
    }, TrackController.fRo = e => {
        TrackController.EndTrack(3, e.Id)
    }, TrackController.o1m = () => {
        _a.Ahf()
    }, TrackController.mIe = (e, r) => {
        if (3 === r) {
            for (const a of ModelManager_1.ModelManager.TrackModel.GetTracksByType(1)
                    ?.values() ?? []) {
                var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a.Id);
                if (29 === t?.ObjectType && 1 === t?.RelativeType && t.RelativeId === e) return void TrackController
                    .EndTrack(1, a.Id)
            }
            for (const o of ModelManager_1.ModelManager.TrackModel.GetTracksByType(2)
                    ?.values() ?? []) {
                var n = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(o.Id);
                if (29 === n?.ObjectType && 1 === n?.RelativeType && n.RelativeId === e) return void TrackController
                    .EndTrack(2, o.Id)
            }
        }
    };
//# sourceMappingURL=TrackController.js.map
