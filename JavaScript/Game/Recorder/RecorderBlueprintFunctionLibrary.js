"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.BpFxEffectRecorderObject = exports.EFFECT_CREATE_ADVANCE = exports.RECORDER_MAX_EFFECT_SPEED = exports
    .RECORDER_MAX_SPEED = exports.RECORD_INTERVAL = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Stats_1 = require("../../Core/Common/Stats"),
    Time_1 = require("../../Core/Common/Time"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    CameraController_1 = require("../Camera/CameraController"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    EffectSystem_1 = require("../Effect/EffectSystem"),
    Global_1 = require("../Global"),
    ModelManager_1 = require("../Manager/ModelManager"),
    GameplayCueHookCommonItem_1 = require(
        "../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/CommonItem/GameplayCueHookCommonItem"),
    CharacterActorComponent_1 = require("../NewWorld/Character/Common/Component/CharacterActorComponent"),
    VehicleActorComponent_1 = require("../NewWorld/Vehicle/Common/VehicleActorComponent"),
    SceneInteractionManager_1 = require("../Render/Scene/Interaction/SceneInteractionManager"),
    GameplayCueRecorder_1 = require("./GameplayCueRecorder"),
    RecordCurveObject_1 = require("./RecordCurveObject");
exports.RECORD_INTERVAL = .016667, exports.RECORDER_MAX_SPEED = 3e3, exports.RECORDER_MAX_EFFECT_SPEED = 1e5, exports
    .EFFECT_CREATE_ADVANCE = .1;
class MaterialControllerParam {
    constructor(r, e, t) {
        this.Data = r, this.UserData = e, this.StartTime = t
    }
}
class CameraRecorderObject {
    constructor(r, e, t, i) {
        this.OC = r, this.Recorder = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
                "Start Camera Recorder", ["Actor", r.GetName()], ["Time", t]), this.Recorder = UE.NewObject(UE
                .KuroCameraRecorder.StaticClass()), this.Recorder.SetRecordActor(r, i, exports.RECORDER_MAX_SPEED),
            this.Recorder.StartRecorder(e, t)
    }
    TickRecorder(r) {
        this.Recorder.TickRecorder(r)
    }
    StopRecorder() {
        var r = RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Stop Camera Recorder", ["Actor", this.OC?.GetName()], [
            "Time", r
        ]), this.Recorder.StopRecorder()
    }
}
class CharacterRecorderObject {
    constructor(r, e, t, i, n, o, c, u) {
        this.Tae = r, this.GQu = e, this.ae = t, this.n8 = i, this.E0 = 0, this.Recorder = void 0, this.nWg =
            new Map, this.sWg = new Map, this.far = new Map, this.tfe = void 0, this.FQu = r => {}, this.par = (r,
                e, t) => {
                this.far.set(t, new MaterialControllerParam(r, e, RecorderBlueprintFunctionLibrary
                    .RecordingTimeNoBlueprint()))
            }, this.var = r => {
                var e, t = this.far.get(r);
                t && (RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint() < t.StartTime && Log_1.Log
                    .CheckError() && Log_1.Log.Error("Test", 6, `Remove MaterialController: ${r} at ` +
                        RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint()), (e = this.Recorder
                        .AddNotify(UE.TsAnimNotifyStateAddMaterialController_C.StaticClass(), FNameUtil_1
                            .FNameUtil.EMPTY, t.StartTime, RecorderBlueprintFunctionLibrary
                            .RecordingTimeNoBlueprint() - t.StartTime)) && (e.ControllerData = t.Data, e
                        .UserData = t.UserData), this.far.delete(r))
            }, this.G5u = () => {
                var r, e = this.Tae.GetEntityNoBlueprint(),
                    t = e.GetComponent(136);
                this.Recorder.TickRecorder(Time_1.Time.DeltaTimeSeconds * e.TimeDilation * (t ? t.CurrentTimeScale :
                    1));
                for ([r] of this.far) this.var(r)
            }, this.E0 = r.GetEntityIdNoBlueprint(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
                "Start Character Recorder", ["Actor", r.GetName()], ["EntityId", this.E0], ["Time", t]);
        e = r => {
            var e;
            this.tfe = this.Tae.Mesh?.SkeletalMesh, this.Recorder = UE.NewObject(UE.KuroCharacterRecorder
                    .StaticClass()), this.nWg.set(this.tfe, this.Recorder), this.Recorder
                .bRecordSkeletalMeshAnimSeq = o, this.Recorder.bActorPossessable = c, this.Recorder
                .bComponentPossessable = u, this.Recorder.bUseClone = !CharacterRecorderObject.NotUseCloneType
                .has(this.Tae.GetEntityNoBlueprint()
                    .GetComponent(1)
                    .CreatureData.GetEntityType()), this.Recorder.bUseClone || (e = (0, puerts_1.$ref)(void 0),
                    UE.KuroAnimEdLibrary.CreateNewBlueprint(this.n8 + this.Tae.GetName(), this.Tae, e, void 0),
                    this.Recorder.BaseBlueprint = (0, puerts_1.$unref)(e)), this.Recorder.SetRecordActor(this
                    .Tae, n, exports.RECORDER_MAX_SPEED), this.Recorder.StartRecorder(this.GQu, r), this
                .Recorder.SetNotifiesRecordConfigs(RecorderBlueprintFunctionLibrary.RecordNotifies,
                    RecorderBlueprintFunctionLibrary.ReplaceNotifies)
        };
        e(t), this.FQu = e, EventSystem_1.EventSystem.AddWithTarget(r.CharRenderingComponent, EventDefine_1
                .EEventName.OnAddMaterialController, this.par), EventSystem_1.EventSystem.AddWithTarget(r
                .CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, this.var),
            EventSystem_1.EventSystem.AddWithTarget(r.GetEntityNoBlueprint(), EventDefine_1.EEventName
                .OnBeforeCharacterMorphTypeChanged, this.G5u)
    }
    static get NotUseCloneType() {
        return this.gAr || (this.gAr = new Set([Protocol_1.Aki.Protocol.kks.Proto_Player, Protocol_1.Aki.Protocol
            .kks.HI_
        ])), this.gAr
    }
    TickRecorder(r) {
        var e, t, i;
        this.tfe !== this.Tae.Mesh?.SkeletalMesh ? (e = RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint(),
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Change Character Mesh Recorder", ["Actor", this
                .Tae?.GetName()
            ], ["EntityId", this.E0], ["Time", e]), (t = this.Recorder.AddNotify(UE
                .TsAnimNotifyStateAddCharRendering_C.StaticClass(), FNameUtil_1.FNameUtil.EMPTY, this.ae,
                e - this.ae)) && (t.RenderType = this.Tae.RenderType), this.Recorder.PauseRecorder(), this.sWg
            .set(this.tfe, e), t = this.Recorder.GetMainGuid(), this.tfe = this.Tae.Mesh?.SkeletalMesh, this
            .Recorder = this.nWg.get(this.tfe), this.Recorder ? this.Recorder.ContinueRecorder(e - this.sWg.get(
                this.tfe)) : this.FQu(e), i = this.Recorder.GetMainGuid(), UE.KuroRecorderLibrary
            .ChangeAttachTrack(this.GQu, t, i, e)) : this.Recorder.TickRecorder(r)
    }
    StopRecorder() {
        var r, e, t = RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint(),
            t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Stop Character Recorder", ["Actor", this.Tae
                ?.GetName()
            ], ["EntityId", this.E0], ["Time", t]), this.Recorder.AddNotify(UE
                .TsAnimNotifyStateAddCharRendering_C.StaticClass(), FNameUtil_1.FNameUtil.EMPTY, this.ae,
                RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint() - this.ae));
        t && (t.RenderType = this.Tae.RenderType), EntitySystem_1.EntitySystem.Get(this.E0) && (EventSystem_1
            .EventSystem.RemoveWithTarget(this.Tae.CharRenderingComponent, EventDefine_1.EEventName
                .OnAddMaterialController, this.par), EventSystem_1.EventSystem.RemoveWithTarget(this.Tae
                .CharRenderingComponent, EventDefine_1.EEventName.OnRemoveMaterialController, this.var),
            EventSystem_1.EventSystem.RemoveWithTarget(this.Tae.GetEntityNoBlueprint(), EventDefine_1.EEventName
                .OnBeforeCharacterMorphTypeChanged, this.G5u));
        for ([r] of this.far) this.var(r);
        for ([, e] of this.nWg) e.StopRecorder()
    }
}
CharacterRecorderObject.gAr = void 0;
class SceneItemRecorderObject {
    constructor(r, t, i, n) {
        this.Ear = r, this.Sar = new Array, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
            "Start SceneItem Recorder", ["Name", r.Owner.GetName()], ["Path", SceneInteractionManager_1
                .SceneInteractionManager.Get()
                .GetSceneInteractionLevelName(r.GetSceneInteractionLevelHandleId())
            ], ["EntityId", r.Entity.Id], ["Time", i]);
        var e = r.Owner;
        const o = UE.NewObject(UE.KuroMeshRecorder.StaticClass());
        this.Sar.push(o), o.SetRecordActor(e, n, exports.RECORDER_MAX_EFFECT_SPEED), o.StartRecorder(t, i);
        var c = SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetSceneInteractionAllActorsInLevel(r.GetSceneInteractionLevelHandleId());
        if (c) {
            var u = new Set;
            for (let r = 0, e = c.Num(); r < e; r++) {
                var a = c.Get(r);
                if (u.has(a)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6,
                    "Recorder Repetitive SceneItemActor", ["Actor", a.GetName()]);
                else if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "  SceneItem Child", ["Name", a
                    .GetName()]), u.add(a), !(!a.RootComponent || a instanceof UE.Brush || a instanceof UE
                        .LevelSequenceActor)) {
                    const o = UE.NewObject(UE.KuroMeshRecorder.StaticClass());
                    this.Sar.push(o), o.SetRecordActor(a, n, exports.RECORDER_MAX_SPEED), o.StartRecorder(t, i)
                }
            }
        }
    }
    TickRecorder(r) {
        for (const e of this.Sar) e.TickRecorder(r)
    }
    StopRecorder() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Stop SceneItem Recorder", ["LevelName",
            SceneInteractionManager_1.SceneInteractionManager.Get()
            .GetSceneInteractionLevelName(this.Ear.GetSceneInteractionLevelHandleId())
        ], ["EntityId", this.Ear?.Entity?.Id], ["Time", RecorderBlueprintFunctionLibrary
            .RecordingTimeNoBlueprint()
        ]);
        for (const r of this.Sar) r.StopRecorder()
    }
}
class EffectRecorderObject {
    constructor(r, e, t, i, n) {
        this.OC = r, this.m$o = e, this.yar = -1, this.Iar = -1, this.Playing = !1, this.iy = void 0, this.n8 = "",
            this.klh = void 0, this.Cce = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
                "Start Effect Recorder", ["Actor", r.GetName()], ["Time", i]), this.Cce = i, this.iy = UE.NewObject(
                UE.KuroEffectRecorder.StaticClass()), this.iy.SetEffectClass(UE.TsRecordEffect_C.StaticClass(),
                EffectSystem_1.EffectSystem.GetEffectModel(e)
                .GetName()), this.iy.SetRecordActor(r, n, exports.RECORDER_MAX_SPEED), this.iy.StartRecorder(t, i);
        n = this.iy.GetShadow();
        this.n8 = UE.KismetSystemLibrary.GetPathName(EffectSystem_1.EffectSystem.GetEffectModel(e)), this.iy
            .RecordStringValue(r, new UE.FName("EffectModelDataPath"), i - exports.EFFECT_CREATE_ADVANCE, this.n8),
            EffectSystem_1.EffectSystem.IsHandleFreeze(e) && (n.LifeTimeType = 3, this.klh || (t = EffectSystem_1
                .EffectSystem.GetSeekToTargetTime(this.m$o), this.klh = new RecordCurveObject_1
                .RecordFloatCurveObject(r, "ManualProcessTime", i, t)), this.iy.AddAutoFloatPropertyTrack(n,
                new UE.FName("ManualProcessTime"), i)), n.EffectModelDataPath = this.n8, n.EffectModelData =
            EffectSystem_1.EffectSystem.GetEffectModel(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
                "Record Effect", ["EffectModel", EffectSystem_1.EffectSystem.GetEffectModel(e)
                    ?.GetName()
                ], ["Path", n.EffectModelDataPath])
    }
    TickRecorder(r) {
        let e = !1;
        var t, i = EffectSystem_1.EffectSystem.GetLastPlayTime(this.m$o),
            n = EffectSystem_1.EffectSystem.GetLastStopTime(this.m$o);
        EffectSystem_1.EffectSystem.IsHandleFreeze(this.m$o) && -1 < (t = EffectSystem_1.EffectSystem
                .GetSeekToTargetTime(this.m$o)) && (this.klh ? this.klh.RecordTick(r, t) : this.klh =
                new RecordCurveObject_1.RecordFloatCurveObject(this.OC, "ManualProcessTime", this.Cce, t)), 0 < i &&
            i !== this.yar && (this.yar = i, e = !0, this.Playing = !0), 0 < n && n !== this.Iar && (this.Iar = n,
                e = !0, this.Playing = !1), e && (this.yar > this.Iar ? this.iy.PlayCommand() : this.iy
            .StopCommand()), this.iy.TickRecorder(r) && (this.Cce += r)
    }
    StopRecorder() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Stop Effect Recorder"), this.klh && (this.klh
                .RecordStop(this.Cce, this.iy, 1), this.klh = void 0), this.yar > this.Iar && this.iy.StopCommand(),
            this.iy.RecordStringValue(this.OC, new UE.FName("EffectModelDataPath"), RecorderBlueprintFunctionLibrary
                .RecordingTimeNoBlueprint(), this.n8), this.iy.StopRecorder()
    }
}
class BpFxEffectRecorderObject {
    constructor(r, e, t, i) {
        this.OC = r, this.ae = t, this.Recorder = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6,
                "Start TsBpFxEffect Recorder", ["Actor", r.GetName()], ["Time", t]), this.Recorder = UE.NewObject(UE
                .KuroTrackRecorder.StaticClass()), this.Recorder.SetRecordActor(r, i, exports.RECORDER_MAX_SPEED),
            this.Recorder.StartRecorder(e, t), (this.OC.Recorder = this)
            .OC.RecorderShadow = this.Shadow, this.Shadow.IsRecorderActor = !0, this.OC.OnRecordStart()
    }
    get Shadow() {
        return this.Recorder.GetShadow()
    }
    TickRecorder(r) {
        this.OC.OnRecordTick(r), this.Recorder.TickRecorder(r)
    }
    StopRecorder(r) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Stop TsBpFxEffect Recorder", ["Actor", this.OC
            .GetName()], ["Time", RecorderBlueprintFunctionLibrary.RecordingTimeNoBlueprint()]), this.OC
            .OnRecordStop(), this.Recorder.AddStaticBoolPropertyTrack(this.OC, new UE.FName("IsRecorderActor"), !0,
                this.ae, r), this.Recorder.StopRecorder(), this.OC.ClearRecorder()
    }
}
exports.BpFxEffectRecorderObject = BpFxEffectRecorderObject;
class RecorderBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary {
    Constructor() {}
    static get CharacterTypes() {
        return RecorderBlueprintFunctionLibrary.CharacterTypesInternal || (RecorderBlueprintFunctionLibrary
            .CharacterTypesInternal = new Set([Protocol_1.Aki.Protocol.kks.Proto_Animal, Protocol_1.Aki
                .Protocol.kks.Proto_Monster, Protocol_1.Aki.Protocol.kks.Proto_Npc, Protocol_1.Aki
                .Protocol.kks.Proto_Player, Protocol_1.Aki.Protocol.kks.Proto_Vision, Protocol_1.Aki
                .Protocol.kks.HI_
            ])), RecorderBlueprintFunctionLibrary.CharacterTypesInternal
    }
    static get SceneItemTypes() {
        return RecorderBlueprintFunctionLibrary.SceneItemTypesInternal || (RecorderBlueprintFunctionLibrary
                .SceneItemTypesInternal = new Set([Protocol_1.Aki.Protocol.kks.Proto_SceneItem])),
            RecorderBlueprintFunctionLibrary.SceneItemTypesInternal
    }
    static get CharacterRecorders() {
        return RecorderBlueprintFunctionLibrary.CharacterRecordersInternal || (RecorderBlueprintFunctionLibrary
                .CharacterRecordersInternal = new Map), RecorderBlueprintFunctionLibrary
            .CharacterRecordersInternal
    }
    static get SceneItemRecorders() {
        return RecorderBlueprintFunctionLibrary.SceneItemRecordersInternal || (RecorderBlueprintFunctionLibrary
                .SceneItemRecordersInternal = new Map), RecorderBlueprintFunctionLibrary
            .SceneItemRecordersInternal
    }
    static get EffectRecorders() {
        return RecorderBlueprintFunctionLibrary.EffectRecordersInternal || (RecorderBlueprintFunctionLibrary
            .EffectRecordersInternal = new Map), RecorderBlueprintFunctionLibrary.EffectRecordersInternal
    }
    static get BpFxEffectRecorders() {
        return RecorderBlueprintFunctionLibrary.BpFxEffectRecordersInternal || (RecorderBlueprintFunctionLibrary
                .BpFxEffectRecordersInternal = new Map), RecorderBlueprintFunctionLibrary
            .BpFxEffectRecordersInternal
    }
    static get GameplayCueRecorders() {
        return RecorderBlueprintFunctionLibrary.GameplayCueRecordersInternal || (
                RecorderBlueprintFunctionLibrary.GameplayCueRecordersInternal = new Map),
            RecorderBlueprintFunctionLibrary.GameplayCueRecordersInternal
    }
    static get CameraRecorders() {
        return RecorderBlueprintFunctionLibrary.CameraRecordersInternal || (RecorderBlueprintFunctionLibrary
            .CameraRecordersInternal = new Map), RecorderBlueprintFunctionLibrary.CameraRecordersInternal
    }
    static FindCenterLocation() {
        var r = RecorderBlueprintFunctionLibrary.CenterLocation;
        return r.DeepCopy(RecorderBlueprintFunctionLibrary.CenterActor ? RecorderBlueprintFunctionLibrary
            .CenterActor.D_K2_GetActorLocation() : Global_1.Global.BaseCharacter.CharacterActorComponent
            .ActorLocationProxyNoUpdate), r
    }
    static Init() {
        RecorderBlueprintFunctionLibrary.RecordNotifies = UE.NewArray(UE.Class),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyEffect_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyStateEffect_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyStateGhost_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyAddMaterialControllerData_C
                .StaticClass()), RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE
                .AnimNotifyAddMaterialControllerDataGroup_C.StaticClass()), RecorderBlueprintFunctionLibrary
            .RecordNotifies.Add(UE.AnimNotifyAddMeshMaterialControllerData_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE
                .AnimNotifyAddMeshMaterialControllerDataGroup_C.StaticClass()), RecorderBlueprintFunctionLibrary
            .RecordNotifies.Add(UE.AnimNotifyAddMotionVertexOffset_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyAddTransferEffect_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.AnimNotifyStateAddMaterialControllerData_C
                .StaticClass()), RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE
                .AnimNotifyStateAddMaterialControllerDataGroup_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.RecordNotifies.Add(UE.KuroANSCurveTrailDecal.StaticClass()),
            RecorderBlueprintFunctionLibrary.ReplaceNotifies = UE.NewArray(UE.Class),
            RecorderBlueprintFunctionLibrary.CenterLocation = Vector_1.Vector.Create(),
            RecorderBlueprintFunctionLibrary.EffectLocation = Vector_1.Vector.Create(),
            RecorderBlueprintFunctionLibrary.OverrideAttached = UE.NewMap(UE.BuiltinName, UE.Guid),
            RecorderBlueprintFunctionLibrary.IgnoreClasses = UE.NewSet(UE.Class),
            RecorderBlueprintFunctionLibrary.IgnoreClasses.Add(UE.BP_Cinematics_Tick_C.StaticClass()),
            RecorderBlueprintFunctionLibrary.Stat1 = Stats_1.Stat.Create("RecorderStat1"),
            RecorderBlueprintFunctionLibrary.Stat2 = Stats_1.Stat.Create("RecorderStat2"),
            RecorderBlueprintFunctionLibrary.Stat3 = Stats_1.Stat.Create("RecorderStat3")
    }
    static StartRecord(r, e, t, i, n, o, c, u, a, d, l) {
        if ((RecorderBlueprintFunctionLibrary.Init(), !RecorderBlueprintFunctionLibrary.Recording) && (r ||
                Global_1.Global.BaseCharacter)) return RecorderBlueprintFunctionLibrary.EnableCharacterRecord =
            n, RecorderBlueprintFunctionLibrary.EnableSceneItemRecord = o, RecorderBlueprintFunctionLibrary
            .EnableEffectRecord = c, RecorderBlueprintFunctionLibrary.EnableCameraRecord = u,
            RecorderBlueprintFunctionLibrary.RecordInterval = i, RecorderBlueprintFunctionLibrary
            .RecordSkeletalMeshAnimSeq = a, RecorderBlueprintFunctionLibrary.ActorPossessable = d,
            RecorderBlueprintFunctionLibrary.ComponentPossessable = l, RecorderBlueprintFunctionLibrary
            .Recording = !0, RecorderBlueprintFunctionLibrary.RecordingTimeInternal = 0,
            RecorderBlueprintFunctionLibrary.CenterActor = r, RecorderBlueprintFunctionLibrary.RecordDist =
            e, RecorderBlueprintFunctionLibrary.RecordDistSquared = e * e, RecorderBlueprintFunctionLibrary
            .CharacterRecorders.clear(), RecorderBlueprintFunctionLibrary.SceneItemRecorders.clear(),
            RecorderBlueprintFunctionLibrary.EffectRecorders.clear(), RecorderBlueprintFunctionLibrary
            .BpFxEffectRecorders.clear(), RecorderBlueprintFunctionLibrary.GameplayCueRecorders.clear(),
            RecorderBlueprintFunctionLibrary.CameraRecorders.clear(), RecorderBlueprintFunctionLibrary
            .OverrideAttached.Empty(), n = (0, puerts_1.$ref)(void 0), RecorderBlueprintFunctionLibrary
            .OutPath = t, UE.KuroAnimEdLibrary.CreateNewLevelSequence(t + "RecordSequence", n, void 0, r ??
                Global_1.Global.BaseCharacter), RecorderBlueprintFunctionLibrary.OutputSequence = (0,
                puerts_1.$unref)(n), UE.KuroDataHelperLibrary.SaveObject(RecorderBlueprintFunctionLibrary
                .OutputSequence), u && (RecorderBlueprintFunctionLibrary.CameraRecorders.set(FNameUtil_1
                    .FNameUtil.GetDynamicFName("FightCamera"), new CameraRecorderObject(CameraController_1
                        .CameraController.MainModel.FightCamera.LogicComponent.CameraActor,
                        RecorderBlueprintFunctionLibrary.OutputSequence, RecorderBlueprintFunctionLibrary
                        .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.RecordInterval)),
                RecorderBlueprintFunctionLibrary.CameraRecorders.set(FNameUtil_1.FNameUtil.GetDynamicFName(
                    "WidgetCamera"), new CameraRecorderObject(CameraController_1.CameraController
                    .MainModel.WidgetCamera.DisplayComponent.CineCamera,
                    RecorderBlueprintFunctionLibrary.OutputSequence, RecorderBlueprintFunctionLibrary
                    .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.RecordInterval)),
                RecorderBlueprintFunctionLibrary.SequenceCameraRecorder = new CameraRecorderObject(
                    CameraController_1.CameraController.MainModel.SequenceCamera.DisplayComponent
                    .CineCamera, RecorderBlueprintFunctionLibrary.OutputSequence,
                    RecorderBlueprintFunctionLibrary.RecordingTimeInternal, RecorderBlueprintFunctionLibrary
                    .RecordInterval), RecorderBlueprintFunctionLibrary.CameraRecorders.set(FNameUtil_1
                    .FNameUtil.GetDynamicFName("SequenceCamera"), RecorderBlueprintFunctionLibrary
                    .SequenceCameraRecorder), RecorderBlueprintFunctionLibrary.OverrideAttached.Set(new UE
                    .FName("SequenceCamera"), RecorderBlueprintFunctionLibrary.SequenceCameraRecorder
                    .Recorder.GetMainGuid())), RecorderBlueprintFunctionLibrary.StartRecordersWhenUpdate(),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CreateEntity,
                RecorderBlueprintFunctionLibrary.OnCreateEntity), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.PlayCameraLevelSequence, RecorderBlueprintFunctionLibrary
                .OnPlayCameraLevelSequence), RecorderBlueprintFunctionLibrary.OutputSequence
    }
    static TickRecord(r) {
        if (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "TickRecord"), RecorderBlueprintFunctionLibrary
            .Recording && (RecorderBlueprintFunctionLibrary.CenterActor || Global_1.Global.BaseCharacter)) {
            var e, t, i, n, o, c, u = Time_1.Time.DeltaTimeSeconds;
            RecorderBlueprintFunctionLibrary.RecordingTimeInternal += u, RecorderBlueprintFunctionLibrary.Stat3
                .Start(), RecorderBlueprintFunctionLibrary.StopRecordersWhenUpdate();
            for ([, e] of RecorderBlueprintFunctionLibrary.CameraRecorders) e.TickRecorder(u);
            for ([, t] of RecorderBlueprintFunctionLibrary.CharacterRecorders) t.TickRecorder(u);
            for ([, i] of RecorderBlueprintFunctionLibrary.SceneItemRecorders) i.TickRecorder(u);
            for ([, n] of RecorderBlueprintFunctionLibrary.EffectRecorders) n.TickRecorder(u);
            for ([, o] of RecorderBlueprintFunctionLibrary.BpFxEffectRecorders) o.TickRecorder(u);
            for ([, c] of RecorderBlueprintFunctionLibrary.GameplayCueRecorders) c.TickRecorder(u);
            RecorderBlueprintFunctionLibrary.StartRecordersWhenUpdate(), RecorderBlueprintFunctionLibrary.Stat3
                .Stop()
        }
    }
    static StopRecord() {
        if (RecorderBlueprintFunctionLibrary.Recording) {
            for (var [, r] of RecorderBlueprintFunctionLibrary.CameraRecorders) r.StopRecorder();
            RecorderBlueprintFunctionLibrary.CameraRecorders.clear();
            for (var [, e] of RecorderBlueprintFunctionLibrary.CharacterRecorders) e.StopRecorder();
            RecorderBlueprintFunctionLibrary.CharacterRecorders.clear();
            for (var [, t] of RecorderBlueprintFunctionLibrary.SceneItemRecorders) t.StopRecorder();
            RecorderBlueprintFunctionLibrary.SceneItemRecorders.clear();
            for (var [, i] of RecorderBlueprintFunctionLibrary.EffectRecorders) i.StopRecorder();
            RecorderBlueprintFunctionLibrary.EffectRecorders.clear();
            for (var [, n] of RecorderBlueprintFunctionLibrary.BpFxEffectRecorders) n.StopRecorder(
                RecorderBlueprintFunctionLibrary.RecordingTimeInternal);
            RecorderBlueprintFunctionLibrary.BpFxEffectRecorders.clear();
            for (var [, o] of RecorderBlueprintFunctionLibrary.GameplayCueRecorders) o.StopRecorder(
                RecorderBlueprintFunctionLibrary.RecordingTimeInternal);
            RecorderBlueprintFunctionLibrary.GameplayCueRecorders.clear(), RecorderBlueprintFunctionLibrary
                .Recording = !1, RecorderBlueprintFunctionLibrary.RecordingTimeInternal = 0, EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.CreateEntity, RecorderBlueprintFunctionLibrary
                    .OnCreateEntity), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .PlayCameraLevelSequence, RecorderBlueprintFunctionLibrary.OnPlayCameraLevelSequence)
        }
    }
    static IsPlaying() {
        return RecorderBlueprintFunctionLibrary.Playing
    }
    static SetPlaying(r) {
        RecorderBlueprintFunctionLibrary.Playing = r
    }
    static GetPlayingLevelSequence(r) {
        if (!RecorderBlueprintFunctionLibrary.LevelSequencePlayer?.IsValid()) {
            var e = (0, puerts_1.$ref)(void 0),
                t = (UE.GameplayStatics.GetAllActorsOfClass(r, UE.LevelSequenceActor.StaticClass(), e), (0,
                    puerts_1.$unref)(e));
            for (let r = t.Num() - 1; 0 <= r; --r) {
                var i = t.Get(r);
                if (i.IsValid()) {
                    RecorderBlueprintFunctionLibrary.LevelSequencePlayer = i.SequencePlayer;
                    break
                }
            }
        }
        return RecorderBlueprintFunctionLibrary.LevelSequencePlayer
    }
    static IsRecording() {
        return RecorderBlueprintFunctionLibrary.Recording
    }
    static RecordingTime() {
        return RecorderBlueprintFunctionLibrary.RecordingTimeInternal || 0
    }
    static CreateNewDataAsset(r, e) {
        return RecorderBlueprintFunctionLibrary.CreateNewDataAssetNoBlueprint(r, e)
    }
    static CreateNewDataAssetNoBlueprint(r, e) {
        var t = (0, puerts_1.$ref)(void 0);
        return UE.KuroAnimEdLibrary.CreateNewDataAsset(RecorderBlueprintFunctionLibrary.OutPath + r, e, t,
            void 0), (0, puerts_1.$unref)(t)
    }
    static SaveObject(r) {
        UE.KuroDataHelperLibrary.SaveObject(r)
    }
    static RecordingTimeNoBlueprint() {
        return RecorderBlueprintFunctionLibrary.RecordingTimeInternal || 0
    }
    static GetRecordingsText() {
        return RecorderBlueprintFunctionLibrary.RecordingsText
    }
    static StopRecordersWhenUpdate() {
        let r = !1;
        for (var [e, t] of RecorderBlueprintFunctionLibrary.CharacterRecorders) EntitySystem_1.EntitySystem.Get(
            e) || (t.StopRecorder(), RecorderBlueprintFunctionLibrary.CharacterRecorders.delete(e), r = !0);
        for (var [i, n] of RecorderBlueprintFunctionLibrary.SceneItemRecorders) EntitySystem_1.EntitySystem.Get(
            i) || (n.StopRecorder(), RecorderBlueprintFunctionLibrary.SceneItemRecorders.delete(i), r = !0);
        for (var [o, c] of RecorderBlueprintFunctionLibrary.EffectRecorders) EffectSystem_1.EffectSystem
            .IsValid(o) || (c.StopRecorder(), RecorderBlueprintFunctionLibrary.EffectRecorders.delete(o));
        return r
    }
    static StartRecordersWhenUpdate() {
        var r = this.FindCenterLocation();
        RecorderBlueprintFunctionLibrary.Stat1.Start();
        let e = RecorderBlueprintFunctionLibrary.StartEntityRecorders(r);
        RecorderBlueprintFunctionLibrary.Stat1.Stop(), RecorderBlueprintFunctionLibrary.Stat2.Start(),
            RecorderBlueprintFunctionLibrary.StartEffectRecorders(r) && (e = !0),
            RecorderBlueprintFunctionLibrary.Stat2.Stop(), e
    }
    static StartEntityRecorders(r) {
        let e = !1;
        var t, i;
        if (RecorderBlueprintFunctionLibrary.EnableCharacterRecord)
            for (const u of ModelManager_1.ModelManager.CreatureModel.GetAllEntities())
                if (u.Valid && u.Entity) {
                    var n = u.Entity;
                    if (n.Active && !RecorderBlueprintFunctionLibrary.CharacterRecorders.has(u.Entity.Id)) {
                        var o = n.GetComponent(0);
                        if (o && RecorderBlueprintFunctionLibrary.CharacterTypes.has(o.GetEntityType())) {
                            o = n.GetComponent(1);
                            if (o && !(Vector_1.Vector.DistSquared(o.ActorLocationProxy, r) >
                                    RecorderBlueprintFunctionLibrary.RecordDistSquared)) {
                                if (o instanceof CharacterActorComponent_1.CharacterActorComponent) {
                                    var c = new CharacterRecorderObject(o.Actor,
                                        RecorderBlueprintFunctionLibrary.OutputSequence,
                                        RecorderBlueprintFunctionLibrary.RecordingTimeInternal,
                                        RecorderBlueprintFunctionLibrary.OutPath,
                                        RecorderBlueprintFunctionLibrary.RecordInterval,
                                        RecorderBlueprintFunctionLibrary.RecordSkeletalMeshAnimSeq,
                                        RecorderBlueprintFunctionLibrary.ActorPossessable,
                                        RecorderBlueprintFunctionLibrary.ComponentPossessable);
                                    RecorderBlueprintFunctionLibrary.CharacterRecorders.set(n.Id, c)
                                } else {
                                    if (!(o instanceof VehicleActorComponent_1.VehicleActorComponent)) continue;
                                    c = new CharacterRecorderObject(o.Actor, RecorderBlueprintFunctionLibrary
                                        .OutputSequence, RecorderBlueprintFunctionLibrary
                                        .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.OutPath,
                                        RecorderBlueprintFunctionLibrary.RecordInterval,
                                        RecorderBlueprintFunctionLibrary.RecordSkeletalMeshAnimSeq,
                                        RecorderBlueprintFunctionLibrary.ActorPossessable,
                                        RecorderBlueprintFunctionLibrary.ComponentPossessable);
                                    RecorderBlueprintFunctionLibrary.CharacterRecorders.set(n.Id, c)
                                }
                                e = !0
                            }
                        }
                    }
                } if (RecorderBlueprintFunctionLibrary.EnableSceneItemRecord)
            for (const a of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) a.Valid && a.Entity && (
                    t = a.Entity)
                .Active && !RecorderBlueprintFunctionLibrary.SceneItemRecorders.has(a.Entity.Id) && (i = t
                    .GetComponent(0)) && RecorderBlueprintFunctionLibrary.SceneItemTypes.has(i
            .GetEntityType()) && (!(i = t.GetComponent(218))
                    .GetIsSceneInteractionLoadCompleted() || Vector_1.Vector.DistSquared(i.ActorLocationProxy,
                        r) > RecorderBlueprintFunctionLibrary.RecordDistSquared || (i =
                        new SceneItemRecorderObject(i, RecorderBlueprintFunctionLibrary.OutputSequence,
                            RecorderBlueprintFunctionLibrary.RecordingTimeInternal,
                            RecorderBlueprintFunctionLibrary.RecordInterval), RecorderBlueprintFunctionLibrary
                        .SceneItemRecorders.set(t.Id, i), e = !0));
        return e
    }
    static StartEffectRecorders(r) {
        return RecorderBlueprintFunctionLibrary.EffectLocation || (RecorderBlueprintFunctionLibrary
                .EffectLocation = Vector_1.Vector.Create()), RecorderBlueprintFunctionLibrary
            .EnableEffectRecord && EffectSystem_1.EffectSystem.SetEffectStartRecording(
                RecorderBlueprintFunctionLibrary.EffectLocation, r, RecorderBlueprintFunctionLibrary
                .RecordDistSquared, this.OnEffectRecorded), !1
    }
    static StartRecordTsBpFxEffect(r) {
        var e, t, i;
        if (RecorderBlueprintFunctionLibrary.EnableEffectRecord) return (e = RecorderBlueprintFunctionLibrary
            .BpFxEffectRecorders.get(r)) || (t = this.FindCenterLocation(), (i =
                RecorderBlueprintFunctionLibrary.EffectLocation)
            .FromUeVector(r.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(t, i) >
            RecorderBlueprintFunctionLibrary.RecordDistSquared ? void(Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Test", 6, "Record TsBpFxEffect TooFar", ["Name", r.GetName()], ["effectLocation",
                    i
                ], ["centerLocation", t])) : (e = new BpFxEffectRecorderObject(r,
                    RecorderBlueprintFunctionLibrary.OutputSequence, RecorderBlueprintFunctionLibrary
                    .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.RecordInterval),
                RecorderBlueprintFunctionLibrary.BpFxEffectRecorders.set(r, e), e))
    }
    static StopRecordTsBpFxEffect(r) {
        var e = RecorderBlueprintFunctionLibrary.BpFxEffectRecorders.get(r);
        e && (e.StopRecorder(RecorderBlueprintFunctionLibrary.RecordingTimeInternal),
            RecorderBlueprintFunctionLibrary.BpFxEffectRecorders.delete(r))
    }
    static StartRecordGameplayCueHook(e, t) {
        if (RecorderBlueprintFunctionLibrary.EnableEffectRecord) {
            let r = RecorderBlueprintFunctionLibrary.GameplayCueRecorders.get(t);
            var i, n;
            return r ? r : (i = this.FindCenterLocation(), (n = RecorderBlueprintFunctionLibrary.EffectLocation)
                .FromUeVector(e.D_K2_GetActorLocation()), Vector_1.Vector.DistSquared(i, n) >
                RecorderBlueprintFunctionLibrary.RecordDistSquared ? void(Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("Test", 6, "Record GameplayCue TooFar", ["Name", e.GetName()], ["actorLocation",
                        n], ["centerLocation", i])) : ((r = new(t instanceof GameplayCueHookCommonItem_1
                        .GameplayCueHookCommonItem ? GameplayCueRecorder_1.GameplayCueRecorderHook :
                        GameplayCueRecorder_1.GameplayCueRecorderBeam)(e, t,
                        RecorderBlueprintFunctionLibrary.OutputSequence,
                        RecorderBlueprintFunctionLibrary.RecordingTimeInternal,
                        RecorderBlueprintFunctionLibrary.RecordInterval))
                    .Start(), RecorderBlueprintFunctionLibrary.GameplayCueRecorders.set(t, r), r))
        }
    }
    static StopRecordGameplayCueHook(r) {
        var e = RecorderBlueprintFunctionLibrary.GameplayCueRecorders.get(r);
        e && (e.StopRecorder(RecorderBlueprintFunctionLibrary.RecordingTimeInternal),
            RecorderBlueprintFunctionLibrary.GameplayCueRecorders.delete(r))
    }
    static RecorderPlayerInitialize() {
        RecorderBlueprintFunctionLibrary.RecorderPlayerInitializeTs()
    }
    static RecorderPlayerInitializeTs() {
        RecorderBlueprintFunctionLibrary.RecorderPlayerInitialized || (RecorderBlueprintFunctionLibrary
            .RecorderPlayerInitialized = !0, EffectSystem_1.EffectSystem.Initialize())
    }
    static FindCharacterRecorder(r) {
        if (r) return RecorderBlueprintFunctionLibrary.CharacterRecorders.get(r.GetEntityIdNoBlueprint())
            ?.Recorder
    }
}
RecorderBlueprintFunctionLibrary.CharacterTypesInternal = void 0, RecorderBlueprintFunctionLibrary
    .SceneItemTypesInternal = void 0, RecorderBlueprintFunctionLibrary.Playing = !1, RecorderBlueprintFunctionLibrary
    .LevelSequencePlayer = void 0, RecorderBlueprintFunctionLibrary.Recording = !1, RecorderBlueprintFunctionLibrary
    .RecordingTimeInternal = 0, RecorderBlueprintFunctionLibrary.OutPath = "", RecorderBlueprintFunctionLibrary
    .OutputSequence = void 0, RecorderBlueprintFunctionLibrary.CenterActor = void 0, RecorderBlueprintFunctionLibrary
    .RecordDist = 0, RecorderBlueprintFunctionLibrary.RecordDistSquared = 0, RecorderBlueprintFunctionLibrary
    .SequenceCameraRecorder = void 0, RecorderBlueprintFunctionLibrary.CharacterRecordersInternal = void 0,
    RecorderBlueprintFunctionLibrary.SceneItemRecordersInternal = void 0, RecorderBlueprintFunctionLibrary
    .EffectRecordersInternal = void 0, RecorderBlueprintFunctionLibrary.BpFxEffectRecordersInternal = void 0,
    RecorderBlueprintFunctionLibrary.GameplayCueRecordersInternal = void 0, RecorderBlueprintFunctionLibrary
    .CameraRecordersInternal = void 0, RecorderBlueprintFunctionLibrary.RecordingsText = "",
    RecorderBlueprintFunctionLibrary.RecordNotifies = UE.NewArray(UE.Class), RecorderBlueprintFunctionLibrary
    .ReplaceNotifies = UE.NewArray(UE.Class), RecorderBlueprintFunctionLibrary.EnableCharacterRecord = !1,
    RecorderBlueprintFunctionLibrary.EnableSceneItemRecord = !1, RecorderBlueprintFunctionLibrary.EnableEffectRecord = !
    1, RecorderBlueprintFunctionLibrary.EnableCameraRecord = !0, RecorderBlueprintFunctionLibrary.ActorPossessable = !0,
    RecorderBlueprintFunctionLibrary.ComponentPossessable = !0, RecorderBlueprintFunctionLibrary.CenterLocation =
    Vector_1.Vector.Create(), RecorderBlueprintFunctionLibrary.OverrideAttached = UE.NewMap(UE.BuiltinName, UE.Guid),
    RecorderBlueprintFunctionLibrary.IgnoreClasses = UE.NewSet(UE.Class), RecorderBlueprintFunctionLibrary
    .RecordInterval = exports.RECORD_INTERVAL, RecorderBlueprintFunctionLibrary.RecordSkeletalMeshAnimSeq = !0,
    RecorderBlueprintFunctionLibrary.EffectLocation = void 0, RecorderBlueprintFunctionLibrary.Stat1 = void 0,
    RecorderBlueprintFunctionLibrary.Stat2 = void 0, RecorderBlueprintFunctionLibrary.Stat3 = void 0,
    RecorderBlueprintFunctionLibrary.OnEffectRecorded = (r, e) => {
        RecorderBlueprintFunctionLibrary.EffectRecorders.has(r) || (e = new EffectRecorderObject(e, r,
                RecorderBlueprintFunctionLibrary.OutputSequence, RecorderBlueprintFunctionLibrary
                .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.RecordInterval),
            RecorderBlueprintFunctionLibrary.EffectRecorders.set(r, e))
    }, RecorderBlueprintFunctionLibrary.RecorderPlayerInitialized = !1, RecorderBlueprintFunctionLibrary
    .OnCreateEntity = (r, e) => {
        var t, i;
        RecorderBlueprintFunctionLibrary.CharacterRecorders.has(e.Id) || (i = e.Entity.GetComponent(3))
            ?.Valid && (t = RecorderBlueprintFunctionLibrary.FindCenterLocation(), Vector_1.Vector.DistSquared(i
                .ActorLocationProxyNoUpdate, t) > RecorderBlueprintFunctionLibrary.RecordDistSquared || (i =
                new CharacterRecorderObject(e.Entity.GetComponent(3)
                    .Actor, RecorderBlueprintFunctionLibrary.OutputSequence, RecorderBlueprintFunctionLibrary
                    .RecordingTimeInternal, RecorderBlueprintFunctionLibrary.OutPath,
                    RecorderBlueprintFunctionLibrary.RecordInterval, RecorderBlueprintFunctionLibrary
                    .RecordSkeletalMeshAnimSeq, RecorderBlueprintFunctionLibrary.ActorPossessable,
                    RecorderBlueprintFunctionLibrary.ComponentPossessable), RecorderBlueprintFunctionLibrary
                .CharacterRecorders.set(e.Id, i)))
    }, RecorderBlueprintFunctionLibrary.OnPlayCameraLevelSequence = (r, e, t, i, n, o) => {
        e = RecorderBlueprintFunctionLibrary.FindCharacterRecorder(e), e && RecorderBlueprintFunctionLibrary
            .OverrideAttached.Set(new UE.FName("Role"), e.GetMainGuid()), RecorderBlueprintFunctionLibrary
            .EnableCameraRecord && RecorderBlueprintFunctionLibrary.SequenceCameraRecorder?.Recorder &&
            RecorderBlueprintFunctionLibrary.OverrideAttached.Set(new UE.FName("SequenceCamera"),
                RecorderBlueprintFunctionLibrary.SequenceCameraRecorder.Recorder.GetMainGuid()), e = UE
            .KismetMathLibrary.Conv_TransformDoubleToTransform(i);
        UE.KuroRecorderLibrary.CopyLevelSequence(r, RecorderBlueprintFunctionLibrary.OutputSequence,
            RecorderBlueprintFunctionLibrary.RecordingTimeInternal, RecorderBlueprintFunctionLibrary
            .OverrideAttached, RecorderBlueprintFunctionLibrary.IgnoreClasses, e)
    }, exports.default = RecorderBlueprintFunctionLibrary;
//# sourceMappingURL=RecorderBlueprintFunctionLibrary.js.map
