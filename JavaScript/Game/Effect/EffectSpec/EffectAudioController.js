"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EffectAudioController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Time_1 = require("../../../Core/Common/Time"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    EffectModelAudio_1 = require("../../Render/Effect/Data/EffectModelAudio"),
    SPECIAL_MAP_ID = 9300,
    SPECIAL_MAP_AUDIO_CD = 80,
    SPECIAL_MAP_EVENT_SPAWN_CD = 100,
    DELTA_TIME_INTERVAL = 25,
    PRELOAD_ACTOR_COUNT = 20,
    SPAWN_ACTOR_COUNT = 2;
class EventModelInfo {
    constructor(o) {
        this.Event = "", this.Start = !1, this.Event = o
    }
    GetName() {
        return this.Event
    }
    GetAudioEvent() {
        return this.Event
    }
    IsValid() {
        return "" !== this.Event
    }
    IsAudioEventValid() {
        return "" !== this.Event
    }
    GetCompare() {
        return this.Event
    }
}
class EffectModelInfo {
    constructor(o) {
        this.Start = !1, this.Model = void 0, this.Model = o
    }
    GetName() {
        return this.Model?.GetName()
    }
    GetAudioEvent() {
        return this.Model?.AudioEvent?.GetName()
    }
    IsValid() {
        return this.Model?.IsValid() ?? !1
    }
    IsAudioEventValid() {
        return this.Model?.AudioEvent?.IsValid() ?? !1
    }
    GetCompare() {
        return this.Model
    }
}
class EffectAudioController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            for (let o = 0; o < PRELOAD_ACTOR_COUNT; o++) {
                var t = ActorSystem_1.ActorSystem.Get(UE.BP_EffectAudio_C.StaticClass(), EffectAudioController.S2c
                    .ToUeTransform(), void 0);
                t && (t.bIsPermanentActor = !0, ActorSystem_1.ActorSystem.Put("特效音频播放Actor预创建回池", t))
            }
            return !0
        }
        static OnTick(o) {
            EffectAudioController.mie += o * (ModelManager_1.ModelManager.CharacterModel
                ?.InverseSelfCenteredTimeDilation ?? 1), EffectAudioController.mie < DELTA_TIME_INTERVAL || (
                EffectAudioController.mie = 0, EffectAudioController.M2c(), EffectAudioController.E2c())
        }
        static E2c() {
            if (0 !== EffectAudioController.I2c.size) {
                EffectAudioController.T2c.Start();
                for (const i of EffectAudioController.I2c) {
                    var t = i[1];
                    if (0 !== t.EffectUidList.size) {
                        for (const l of t.EffectUidList) {
                            var o = EffectAudioController.MQe.get(l);
                            if (o && o.EffectActor)
                                if (o.IsTransform) {
                                    if (!t.EffectModel.Start) {
                                        var e = o.EffectActor;
                                        if (!e || "function" != typeof e.GetLocation) continue;
                                        e = e.GetLocation();
                                        if (!e || "number" != typeof e.X) continue;
                                        var r = new UE.Vector;
                                        r.Set(e.X, e.Y, e.Z), t.Locations.Add(r)
                                    }
                                } else {
                                    e = o.EffectActor;
                                    if ("function" != typeof e.IsValid || "function" != typeof e
                                        .D_K2_GetActorLocation) Log_1.Log.CheckError() && Log_1.Log.Error("Audio",
                                        42, "[EffectAudioCtrl] 类型判断失败", ["ActorUid", t.ActorUid], ["GetType",
                                            typeof o.EffectActor
                                        ], ["EffectActor", o.EffectActor]);
                                    else if (e.IsValid()) {
                                        var r = e.D_K2_GetActorLocation(),
                                            f = new UE.Vector;
                                        if (f.Set(r.X, r.Y, r.Z), t.EffectModel instanceof EffectModelAudio_1
                                            .default && 0 !== t.EffectModel.LocationOffsets.Num())
                                            for (let o = 0; o < t.EffectModel.LocationOffsets.Num(); o++) t
                                                .Locations.Add(f.op_Addition(t.EffectModel.LocationOffsets.Get(o)));
                                        else t.EffectModel instanceof EventModelInfo, t.Locations.Add(f)
                                    }
                                }
                        }
                        t.EffectModel instanceof EventModelInfo && !t.EffectModel.Start && (AudioSystem_1
                            .AudioSystem.SetRtpcValue("effect_count", t.EffectUidList.size, {
                                Actor: t.Actor
                            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                            "[EffectAudioCtrl][Audio事件] ---- 音效合并更新RTPC", ["ActorUid", t.ActorUid], ["Count", t
                                .EffectUidList.size
                            ], ["Locations", t.Locations]), t.EffectModel.Start = !0, 0 < t.Locations.Num() && (
                            t.AkComponent.SetLocationOffsets(t.Locations), t.Locations.Empty())
                    }
                }
                EffectAudioController.T2c.Stop()
            }
        }
        static bYu(o) {
            return new(o instanceof EffectModelAudio_1.default ? EffectModelInfo : EventModelInfo)(o)
        }
        static AddPlayEffectAudio(o, t, e, r, f, i) {
            var l = EffectAudioController.bYu(o);
            if (!Info_1.Info.IsBuildShipping)
                if (i) {
                    var n = t;
                    if (!n || "function" != typeof n.GetLocation) return Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Audio", 42, "[EffectAudioCtrl] AddPlayEffectAudio异常，Transform没有GetLocation方法", [
                            "effectActor", t
                        ], ["type", typeof t], ["param", o]), 0;
                    var n = n.GetLocation();
                    if (!n || "number" != typeof n.X) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                        "[EffectAudioCtrl] AddPlayEffectAudio异常，Transform没有X", ["effectActor", t], ["type",
                            typeof t
                        ], ["param", o]), 0
                } else if ("function" != typeof t.IsValid || "function" != typeof t.D_K2_GetActorLocation)
            return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                    "[EffectAudioCtrl] AddPlayEffectAudio异常，Actor没有D_K2_GetActorLocation", ["effectActor", t], [
                        "type", typeof t
                    ], ["param", o]), 0;
            return t instanceof UE.Actor && l instanceof EffectModelInfo && l.Model?.EnableOcclusion ? this
                .PostAudioEventFromEffectModel(t, l.Model, r) : !(n = l.GetAudioEvent()) || 0 === n.length ||
                EffectAudioController.CheckSpecialInstanceDungeonEvent(n) || EffectAudioController
                .CheckHitEffectCooldownTime(e, n) || EffectAudioController.X81(n) ? 0 : (o = ++EffectAudioController
                    .b2c, e = {
                        ActorUid: 0,
                        EffectActor: t,
                        IsTransform: i,
                        Callback: f
                    }, EffectAudioController.L2c.set(o, e), EffectAudioController.w2c.set(o, {
                        EffectModel: l,
                        Priority: r
                    }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl] 加入待处理列表", [
                        "EffectUid", o
                    ], ["AudioEvent", n]), o)
        }
        static OnStopEffectAudio(o, t, e = !0) {
            var r;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl] Stop", ["EffectUid", o], [
                    "Context", t
                ]), EffectAudioController.$gC.has(o) ? this.WgC(o) : EffectAudioController.L2c.has(o) ? (
                    EffectAudioController.L2c.delete(o), EffectAudioController.w2c.delete(o), Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Audio", 42, "[EffectAudioCtrl] Audio还在待处理列表中就Stop了", ["EffectUid",
                        o])) : EffectAudioController.MQe.has(o) ? (t = EffectAudioController.MQe.get(o), e && t
                    .Callback && t.Callback(), e = t.ActorUid, EffectAudioController.I2c.has(e) ? (r =
                        EffectAudioController.I2c.get(e))
                    .EffectModel?.IsValid() ? (r.EffectUidList.delete(o), this.KgC(t, r), Log_1.Log.CheckDebug() &&
                        Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl][维护AudioMap] - DeleteAudioItem", ["ActorUid",
                            e
                        ], ["EffectUid", o], ["AudioEvent", r.EffectModel.GetAudioEvent()], ["AudioCount",
                            EffectAudioController.MQe.size - 1
                        ]), 0 === r.EffectUidList.size && ((t = r.EffectModel.GetAudioEvent()) &&
                            EffectAudioController.K6.has(t) && EffectAudioController.K6.delete(t),
                            EffectAudioController.gTt(r), EffectAudioController.R2c(r, r.Priority),
                            EffectAudioController.I2c.delete(e)), EffectAudioController.MQe.delete(o)) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Audio", 42, "[EffectAudioCtrl] EffectModel无效", ["ActorUid",
                        e], ["EffectUid", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                        "[EffectAudioCtrl] ActorInfoMap没有指定ActorUid", ["ActorUid", e], ["EffectUid", o])) : Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl] AudioInfoMap中不存在指定的Uid", [
                    "EffectUid", o
                ])
        }
        static CheckInSpecialInstanceDungeon() {
            return ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.MapConfigId === SPECIAL_MAP_ID
        }
        static CheckSpecialInstanceDungeonEvent(o) {
            if (ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.MapConfigId === SPECIAL_MAP_ID) {
                if (o.includes("play_role_com_imp_texture") || o.includes("play_enm_com_imp_texture")) return Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl][Skip] 跳过音频", [
                        "AudioEvent", o
                    ]), !0;
                if (o.includes("DA_Au_Role_Common_Imp_Texture")) return Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Audio", 42, "[EffectAudioCtrl][Skip] 跳过特效DA", ["AudioEvent", o]), !0
            }
            return !1
        }
        static CheckHitEffectCooldownTime(o, t) {
            var e, r;
            return !(ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.MapConfigId !== SPECIAL_MAP_ID || !
                o || 1 === o) && ((r = (e = Time_1.Time.Now - (EffectAudioController.Y81.get(o) ?? 0)) <
                SPECIAL_MAP_AUDIO_CD) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[EffectAudioCtrl][Skip]跳过，受击音频CD中", ["HitEffectType", EffectAudioController.z81(o)], [
                    "AudioEvent", t
                ], ["Time", e]) : EffectAudioController.Y81.set(o, Time_1.Time.Now), r)
        }
        static M2c() {
            if (0 !== EffectAudioController.L2c.size) {
                EffectAudioController.A2c.Start();
                for (const e of EffectAudioController.L2c) {
                    var o = e[0],
                        t = e[1];
                    EffectAudioController.P2c(o, t)
                }
                for (const r of EffectAudioController.x2c) EffectAudioController.L2c.delete(r),
                    EffectAudioController.w2c.delete(r);
                EffectAudioController.x2c.length = 0, EffectAudioController.U2c >= SPAWN_ACTOR_COUNT && 0 !==
                    EffectAudioController.L2c.size && (EffectAudioController.mie = DELTA_TIME_INTERVAL),
                    EffectAudioController.U2c = 0, EffectAudioController.D2c.clear(), EffectAudioController.B2c
                    .clear(), EffectAudioController.A2c.Stop()
            }
        }
        static P2c(o, t) {
            var e, r, f;
            EffectAudioController.w2c.has(o) ? (e = EffectAudioController.w2c.get(o))
                .EffectModel.IsAudioEventValid() ? EffectAudioController.U2c >= SPAWN_ACTOR_COUNT &&
                EffectAudioController.k2c(e.EffectModel, e.Priority) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Audio", 42, "[EffectAudioCtrl] 本帧SpawnActor数量超额度,下一帧处理", ["EffectUid", o]) : (
                    EffectAudioController.x2c.push(o), r = EffectAudioController.O2c(e.EffectModel, e.Priority), t
                    .ActorUid = r, EffectAudioController.I2c.has(r) ? ((f = EffectAudioController.I2c.get(r))
                        .EffectUidList.add(o), EffectAudioController.MQe.set(o, t), Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("Audio", 42, "[EffectAudioCtrl][维护AudioMap] ---- AddAudioItem", ["ActorUid", r],
                            ["EffectUid", o], ["AudioEvent", f.EffectModel.GetAudioEvent()], ["AudioCount",
                                EffectAudioController.MQe.size
                            ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                        "[EffectAudioCtrl] 未能正常获取指定ActorInfo", ["ActorUid", r], ["EffectUid", o], ["AudioEvent", e
                            .EffectModel.GetAudioEvent()
                        ])) : EffectAudioController.x2c.push(o) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio",
                    42, "[EffectAudioCtrl] PendingEffectModelMap不含指定UID", ["EffectUid", o])
        }
        static k2c(o, t) {
            return 2 === t ? !EffectAudioController.B2c.has(o.GetCompare()) : !EffectAudioController.D2c.has(o
                .GetCompare())
        }
        static O2c(o, t) {
            return 2 === t ? EffectAudioController.q2c(o, EffectAudioController.B2c, t) : EffectAudioController.q2c(
                o, EffectAudioController.D2c, t)
        }
        static q2c(o, t, e) {
            if (!t.has(o.GetCompare())) {
                EffectAudioController.U2c++;
                var r = EffectAudioController.G2c(o, e);
                if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                    "[EffectAudioCtrl] 未能正常SpawnActor", ["AudioEvent", o.GetAudioEvent()]), 0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[EffectAudioCtrl][合批] -------------- SpawnActor", ["ActorUid", r.ActorUid], ["AudioEvent",
                        o.GetAudioEvent()
                    ], ["EffectActor", r.Actor?.GetName()], ["Priority", e], ["ActorMapCount",
                        EffectAudioController.I2c.size + 1
                    ]), void 0 !== e && ControllerHolder_1.ControllerHolder.GameAudioController.SetRolePriority(
                    e, r.Actor), t.set(o.GetCompare(), r.ActorUid), EffectAudioController.I2c.set(r.ActorUid, r);
                e = o.GetAudioEvent();
                e && (EffectAudioController.K6.set(e, Time_1.Time.Now), EffectAudioController.e0e(r, o, e))
            }
            return t.get(o.GetCompare())
        }
        static G2c(o, t) {
            var e = ActorSystem_1.ActorSystem.Get(UE.BP_EffectAudio_C.StaticClass(), EffectAudioController.S2c
                .ToUeTransform(), void 0);
            if (e) {
                e.bIsPermanentActor = !0;
                var r = e.GetComponentByClass(UE.AkComponent.StaticClass());
                if (r) return {
                    ActorUid: ++EffectAudioController.F2c,
                    Actor: e,
                    AkComponent: r,
                    Locations: UE.NewArray(UE.Vector),
                    EffectUidList: new Set,
                    AudioHandle: 0,
                    EffectModel: o,
                    Priority: t
                };
                Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42, "[EffectAudioCtrl] 获取AkComponent失败"),
                    ActorSystem_1.ActorSystem.Put("获取AkComponent失败", e)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42, "GetActor失败")
        }
        static R2c(o, t) {
            void 0 !== t && ControllerHolder_1.ControllerHolder.GameAudioController.SetRolePriority(0, o.Actor), o
                .AkComponent.SetComponentTickEnabled(!1), ActorSystem_1.ActorSystem.Put("特效音频播放完成Actor回池", o.Actor),
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[EffectAudioCtrl][合批] ------------ RecycleActor", ["ActorUid", o.ActorUid], ["AudioEvent", o
                        .EffectModel.GetAudioEvent()
                    ], ["ActorMapCount", EffectAudioController.I2c.size - 1])
        }
        static e0e(r, o, t) {
            var e = r.AkComponent;
            e && (r.AudioHandle = AudioSystem_1.AudioSystem.PostEvent(t, e, {
                StopWhenOwnerDestroyed: !Info_1.Info.IsGameRunning(),
                CallbackMask: 1,
                CallbackHandler: (o, t) => {
                    if (r.AudioHandle && 0 === o)
                        for (const e of r.EffectUidList) EffectAudioController.OnStopEffectAudio(e,
                            "Callback")
                }
            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                "[EffectAudioCtrl][Audio事件] ---------- PostEvent", ["ActorUid", r.ActorUid], ["AudioHandle", r
                    .AudioHandle
                ], ["EffectModel", o?.GetName()], ["EffectActor", r.Actor?.GetName()])
        }
        static PostAudioEventFromEffectModel(o, t, e) {
            const r = ++EffectAudioController.b2c;
            EffectAudioController.$gC.set(r, {
                AudioHandle: 0,
                EffectModel: t
            });
            var f = AudioSystem_1.AudioSystem.GetAkComponent(o),
                i = t.AudioEvent?.GetName();
            if (!i || !f) return 0;
            void 0 !== e && ControllerHolder_1.ControllerHolder.GameAudioController.SetRolePriority(e, o), f
                .bEnableOcclusion = t.EnableOcclusion ?? !1;
            const l = AudioSystem_1.AudioSystem.PostEvent(i, f, {
                StopWhenOwnerDestroyed: !Info_1.Info.IsGameRunning(),
                CallbackMask: 1,
                CallbackHandler: (o, t) => {
                    l && 0 === o && EffectAudioController.WgC(r)
                }
            });
            return EffectAudioController.$gC.set(r, {
                AudioHandle: l,
                EffectModel: t,
                AkComponent: f
            }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[EffectAudioCtrl][Audio事件] ---------- PostEvent FromEffectModel", ["Uid", r], ["AudioHandle",
                    l], ["AudioEvent", i], ["EffectModel", t?.GetName()], ["EffectActor", o?.GetName()]), r
        }
        static WgC(o) {
            var t, e, r, f, i = EffectAudioController.$gC.get(o);
            i && (t = i.AudioHandle, e = i.AkComponent, i = i.EffectModel, t && !i?.KeepAlive && AudioSystem_1
                .AudioSystem.ExecuteAction(t, 0, {
                    TransitionDuration: i?.FadeOutTime,
                    TransitionFadeCurve: i?.FadeOutCurve
                }), r = i?.TrailingAudioEvent?.GetName(), f = i?.TrailingAudioEvent, r && f?.IsValid() && e && (
                    f = new UE.TransformDouble(e.D_K2_GetComponentLocation()), AudioSystem_1.AudioSystem
                    .PostEvent(r, f), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                    "[EffectAudioCtrl][Audio事件] ---------- PostEvent TrailingAudioEvent", ["Uid", o], [
                        "AudioHandle", t
                    ], ["AudioEvent", r], ["EffectModel", i?.GetName()], ["Location", f.GetLocation()]), Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[EffectAudioCtrl][Audio事件] ---------- StopEvent FromEffectModel", ["Uid", o], [
                        "AudioHandle", t
                    ], ["EffectModel", i?.GetName()]), EffectAudioController.$gC.delete(o))
        }
        static gTt(o) {
            var t;
            0 !== o.AudioHandle && (o.EffectModel instanceof EffectModelInfo ? (t = o.EffectModel)
                .Model?.KeepAlive || (AudioSystem_1.AudioSystem.ExecuteAction(o.AudioHandle, 0, {
                    TransitionDuration: t.Model?.FadeOutTime,
                    TransitionFadeCurve: t.Model?.FadeOutCurve
                }), o.AudioHandle = 0) : (AudioSystem_1.AudioSystem.ExecuteAction(o.AudioHandle, 0), o
                    .AudioHandle = 0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
                "[EffectAudioCtrl][Audio事件] ---------- StopEvent", ["ActorUid", o.ActorUid], ["AudioHandle", o
                    .AudioHandle
                ], ["EffectModel", o.EffectModel?.GetName()], ["EffectActor", o.Actor?.GetName()])
        }
        static KgC(t, e) {
            var r = e.EffectModel,
                f = r?.Model?.TrailingAudioEvent?.GetName(),
                o = r?.Model?.TrailingAudioEvent;
            if (f && o?.IsValid() && t)
                if (o.IsInfinite) Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
                    "[EffectAudioCtrl] 拖尾AudioEvent事件IsInfinite", ["EventName", f], ["EffectModel", r
                    ?.GetName()], ["EffectActor", e.Actor?.GetName()]);
                else {
                    let o = void 0;
                    (o = t.EffectActor instanceof UE.Actor ? new UE.TransformDouble(t.EffectActor
                        .D_K2_GetActorLocation()) : t.EffectActor) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Audio", 42, "[EffectAudioCtrl] 添加拖尾音效", ["ActorUid", e.ActorUid], ["EventName", f], [
                            "EffectModel", r?.GetName()
                        ], ["EffectActor", e.Actor?.GetName()]), EffectAudioController.AddPlayEffectAudio(f, o,
                        void 0, e.Priority, void 0, !0))
                }
        }
        static X81(o) {
            var t = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.MapConfigId;
            if (t === SPECIAL_MAP_ID && EffectAudioController.K6.has(o)) return (t = Time_1.Time.Now -
                    EffectAudioController.K6.get(o)) < SPECIAL_MAP_EVENT_SPAWN_CD && Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Audio", 42, "[EffectAudioCtrl][Skip] 跳过，音频事件Spawn处于CD中", ["AudioEvent", o], [
                    "Time", t
                ]), t < SPECIAL_MAP_EVENT_SPAWN_CD;
            return !1
        }
        static z81(o) {
            switch (o) {
                case 4:
                    return "子弹的命中音效";
                case 3:
                    return "受击音效";
                case 2:
                    return "受击特效";
                default:
                    return o.toString()
            }
        }
    }(exports.EffectAudioController = EffectAudioController)
    .IsTickEvenPausedInternal = !0, EffectAudioController.F2c = 0, EffectAudioController.b2c = 0, EffectAudioController
    .mie = 0, EffectAudioController.S2c = Transform_1.Transform.Create(Quat_1.Quat.Identity, Vector_1.Vector.ZeroVector,
        Vector_1.Vector.ZeroVector), EffectAudioController.I2c = new Map, EffectAudioController.MQe = new Map,
    EffectAudioController.K6 = new Map, EffectAudioController.A2c = Stats_1.Stat.Create(
        "EffectAudioController.HandlePendingMap"), EffectAudioController.T2c = Stats_1.Stat.Create(
        "EffectAudioController.UpdateLocationOffsets"), EffectAudioController.L2c = new Map, EffectAudioController.w2c =
    new Map, EffectAudioController.Y81 = new Map, EffectAudioController.D2c = new Map, EffectAudioController.B2c =
    new Map, EffectAudioController.x2c = [], EffectAudioController.U2c = 0, EffectAudioController.$gC = new Map;
//# sourceMappingURL=EffectAudioController.js.map
