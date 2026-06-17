"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponEnvInteractionAudioController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WeaponEnvInteractionAudioDefine_1 = require("./WeaponEnvInteractionAudioDefine"),
    DEFAULT_PLAY_AUDIO_CD = 300,
    PLAY_AUDIO_THRESHOLD = .9;
class WeaponEnvInteractionAudioController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            var o;
            return WeaponEnvInteractionAudioController.cY && 3 === Info_1.Info.PlatformType && (GlobalData_1
                .GlobalData.BpEventManager.武器交互场景时.Remove(WeaponEnvInteractionAudioController.mbf), GlobalData_1
                .GlobalData.BpEventManager.武器交互场景时.Add(WeaponEnvInteractionAudioController.mbf),
                WeaponEnvInteractionAudioController.guC = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(
                    GlobalData_1.GlobalData.World, UE.KuroInteractionEffectSystem.StaticClass()),
                WeaponEnvInteractionAudioController.guC || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 31,
                    "武器交互场景时: 获取 InteractionEffectSystem 失败"), o = GlobalConfigFromCsvByName_1
                .configGlobalConfigFromCsvByName.GetConfig("GrassCutAudioCd"),
                WeaponEnvInteractionAudioController.CuC = o ? parseFloat(o.Value) * TimeUtil_1.TimeUtil
                .InverseMillisecond : DEFAULT_PLAY_AUDIO_CD, o = GlobalConfigFromCsvByName_1
                .configGlobalConfigFromCsvByName.GetConfig("GrassCutAudioThreshold"),
                WeaponEnvInteractionAudioController.N3C = o ? parseFloat(o.Value) : PLAY_AUDIO_THRESHOLD), !0
        }
        static OnLeaveLevel() {
            return 3 === Info_1.Info.PlatformType && (WeaponEnvInteractionAudioController.guC = UE
                .KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .KuroInteractionEffectSystem.StaticClass()), WeaponEnvInteractionAudioController.guC ||
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 31, "武器交互场景时: 获取 InteractionEffectSystem 失败"),
                WeaponEnvInteractionAudioController.C_p()), !0
        }
        static OnClear() {
            return 3 === Info_1.Info.PlatformType && (GlobalData_1.GlobalData.BpEventManager.武器交互场景时.Remove(
                    WeaponEnvInteractionAudioController.mbf), WeaponEnvInteractionAudioController.guC = void 0,
                WeaponEnvInteractionAudioController.C_p()), !0
        }
        static p_p() {
            var o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
            if (o) {
                const e = o.Id;
                if (WeaponEnvInteractionAudioController.v_p.has(e)) {
                    var n = WeaponEnvInteractionAudioController.v_p.get(e);
                    if (n && n.IsValid()) return n;
                    WeaponEnvInteractionAudioController.v_p.delete(e)
                }
                n = o.GetComponent(1);
                if (n?.Valid && n?.Owner?.IsValid()) {
                    n = n.Owner.GetComponentByClass(UE.KuroEnviInteractionComponent.StaticClass());
                    if (n && n.IsValid()) return WeaponEnvInteractionAudioController.v_p.set(e, n), EventSystem_1
                        .EventSystem.AddWithTarget(o, EventDefine_1.EEventName.RemoveEntity, (o, n) => {
                            n.Id === e && (WeaponEnvInteractionAudioController.v_p.delete(e), Log_1.Log
                                .CheckDebug()) && Log_1.Log.Debug("Audio", 31, "实体已移除，清除缓存的交互组件", [
                                "EntityId", e
                            ])
                        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 31, "获取并缓存交互组件", ["EntityId",
                        e]), n;
                    Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 31,
                        "获取交互组件失败: 实体不包含 KuroEnviInteractionComponent", ["EntityId", e])
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 31, "获取交互组件失败: 实体不包含 ActorComponent", [
                    "EntityId", e
                ])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 31, "获取交互组件失败: 当前实体不存在")
        }
        static C_p() {
            0 < WeaponEnvInteractionAudioController.v_p.size && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio",
                    31, "清除所有缓存的交互组件", ["CacheSize", WeaponEnvInteractionAudioController.v_p.size]),
                WeaponEnvInteractionAudioController.v_p.clear())
        }
        static IsEnabled() {
            return WeaponEnvInteractionAudioController.cY
        }
        static SetEnabled(o) {
            WeaponEnvInteractionAudioController.cY !== o && ((WeaponEnvInteractionAudioController.cY = o) ?
                WeaponEnvInteractionAudioController.OnInit() : WeaponEnvInteractionAudioController.OnClear())
        }
    }(exports.WeaponEnvInteractionAudioController = WeaponEnvInteractionAudioController)
    .cY = !1, WeaponEnvInteractionAudioController.guC = void 0, WeaponEnvInteractionAudioController.puC = 0,
    WeaponEnvInteractionAudioController.CuC = 0, WeaponEnvInteractionAudioController.N3C = 0,
    WeaponEnvInteractionAudioController.v_p = new Map, WeaponEnvInteractionAudioController.mbf = (n, o, e) => {
        if (Time_1.Time.PlayerTime - WeaponEnvInteractionAudioController.puC < WeaponEnvInteractionAudioController.CuC)
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 31, "武器交互场景时: 播放音频时间间隔不足", ["timeInterval", Time_1.Time
                .PlayerTime - WeaponEnvInteractionAudioController.puC
            ]);
        else if (WeaponEnvInteractionAudioController.guC && WeaponEnvInteractionAudioController.guC.IsValid() || (Log_1
                .Log.CheckWarn() && Log_1.Log.Warn("Audio", 31, "武器交互场景时: InteractionEffectSystem 无效"),
                WeaponEnvInteractionAudioController.guC = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(
                    GlobalData_1.GlobalData.World, UE.KuroInteractionEffectSystem.StaticClass())),
            WeaponEnvInteractionAudioController.guC.GrassCutReadBack > WeaponEnvInteractionAudioController.N3C) {
            var t = WeaponEnvInteractionAudioController.p_p();
            let o = void 0;
            for (const l of WeaponEnvInteractionAudioDefine_1.interactionItemInfos) {
                if (l.Foliages) {
                    var r = UE.NewArray(UE.BuiltinString);
                    for (const u of l.Foliages) r.Add(u);
                    var i = WeaponEnvInteractionAudioController.guC.SearchInteractionFoliageArray(r);
                    let n = 0;
                    for (let o = 0; o < i.Num(); o++) n += i.Get(o);
                    if (0 < n) {
                        o = l.AudioKey;
                        break
                    }
                }
                var a = (t?.GetEnviInteractionData()
                        .HitBushActor)
                    ?.GetComponentByClass(UE.StaticMeshComponent.StaticClass());
                if (a?.IsValid() && l.StaticMeshes) {
                    a = UE.KismetSystemLibrary.GetPathName(a.StaticMesh);
                    if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 31, "武器交互场景时", ["pathName", a]), l.StaticMeshes
                        .has(a)) {
                        o = l.AudioKey;
                        break
                    }
                }
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 31, "武器交互场景时", ["GrassCutReadBack",
                WeaponEnvInteractionAudioController.guC.GrassCutReadBack
            ]), void 0 !== o && (WeaponEnvInteractionAudioController.puC = Time_1.Time.PlayerTime, AudioSystem_1
                .AudioSystem.PostEvent(o, new UE.TransformDouble(n)), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Audio", 31, "武器交互场景时: 播放割草音频", ["originPoint", n?.ToString()], ["audioKey", o])
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 31, "武器交互场景时: 不满足播放音频条件", ["RtValue",
            WeaponEnvInteractionAudioController.guC.GrassCutReadBack
        ])
    };
//# sourceMappingURL=WeaponEnvInteractionAudioController.js.map
