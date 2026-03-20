"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    MusicGameDataById_1 = require("../../../../Core/Define/ConfigQuery/MusicGameDataById"),
    RhythmShipLevelById_1 = require("../../../../Core/Define/ConfigQuery/RhythmShipLevelById"),
    RhythmSubLevelById_1 = require("../../../../Core/Define/ConfigQuery/RhythmSubLevelById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    GameSplineUtils_1 = require("../../../LevelGamePlay/Common/GameSplineUtils"),
    TsGameSplineActor_1 = require("../../../LevelGamePlay/Common/TsGameSplineActor"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RhythmShipController_1 = require("../../Activity/ActivityContent/RhythmShip/RhythmShipController"),
    RhythmGameModel_1 = require("./RhythmGameModel"),
    RhythmGameShipController_1 = require("./RhythmGameShipController"),
    RhythmGameUtil_1 = require("./RhythmGameUtil"),
    SPLINE_ENTITY_ID = 2298e5,
    RHYTHM_GAME_CONFIG_PATH = "/Game/Aki/Data/Gameplay/RhythmGame/DefaultRhythmGameConfig.DefaultRhythmGameConfig",
    SYNC_TIME_BEAT_COUNT = 20,
    LOCK_INPUT_AFTER_FINISH_TIME = 300;
class RhythmGameController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    static OnLeaveLevel() {
        return this._RC && (0 !== this.X0C && (AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 0, {
            TransitionDuration: 0
        }), this.X0C = 0), 0 !== this.MEC && (AudioSystem_1.AudioSystem.ExecuteAction(this.MEC, 0, {
            TransitionDuration: 0
        }), this.MEC = 0), 0 !== this.EEC && (AudioSystem_1.AudioSystem.ExecuteAction(this.EEC, 0, {
            TransitionDuration: 0
        }), this.EEC = 0), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount " + this.TIC), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OpenView, this.FQe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, this.$Ge) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), this._RC = !1), super.OnLeaveLevel()
    }
    static async LVg() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "StartRhythmGame");
        var t = ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId,
            t = RhythmShipLevelById_1.configRhythmShipLevelById.GetConfig(t);
        this.Y0C = t?.Music, AudioSystem_1.AudioSystem.PreloadAudioEvent(this.Y0C), await this.wVg();
        let e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.CurrentRole ?? 0;
        ModelManager_1.ModelManager.RhythmShipModel.GetCurrentLevelIsMainLine() && (e = 0), this.PVg(e)
    }
    static async wVg() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "LoadRhythmGameSceneItemAsync");
        var t = [];
        t.push(this.AVg()), t.push(this.DVg()), await Promise.all(t)
    }
    static async AVg() {
        const t = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_Plane_C", () => {
            this.UVg = ActorSystem_1.ActorSystem.Get(UE.BP_Plane_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.UVg ? (Info_1.Info.IsPlayInEditor && this.UVg.SetActorLabel("RhythmGameShipActor"), t.SetResult(!0)) : t.SetResult(!1)
        }), t.Promise
    }
    static async DVg() {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(RHYTHM_GAME_CONFIG_PATH, UE.BP_RhythmGameConfig_C, t => {
            t ? (t.Config.GlobalTimeOffset = 0, ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig = t, ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling = t.Config.FeverScoreMax ?? 500, ModelManager_1.ModelManager.RhythmGameModel.InitializeScoreMultipliers(), e.SetResult(!0)) : e.SetResult(!1)
        }), e.Promise
    }
    static PVg(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----[StartRhythmGameInternal]----"), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----InitTimerSystem----"), this.EVu(), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----InitializeRhythmGameShipController----"), this.UVg && RhythmGameShipController_1.RhythmGameShipController.Initialize(this.UVg), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----FindSplineEntity----"), this.Hnr = ActorSystem_1.ActorSystem.Get(TsGameSplineActor_1.default.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.zie = GameSplineUtils_1.GameSplineUtils.InitGameSplineBySplineEntity(SPLINE_ENTITY_ID, this.Hnr), ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent = this.zie, ModelManager_1.ModelManager.RhythmGameModel.SplineLocation.FromUeVector(this.Hnr.D_K2_GetActorLocation()), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----FindRhythmGameManagerActor----"), this.BVg = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroRhythmGameManager.StaticClass()), ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.Config.GlobalTimeOffset += ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue / 1e3, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----StartRhythmGame----");
        var e = RhythmGameUtil_1.RhythmGameUtil.GetRhythmGameSkillEffectParam(t),
            e = (this.BVg?.InitializeGame(ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.Config, (0, puerts_1.$ref)(e), this.UVg, this.zie), ModelManager_1.ModelManager.RhythmGameModel.ForceTargetActor = this.UVg, ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.EnterSpecialGameplayCamera(2), this.kVg = !0, this.BVg?.SetShipMovementSpeed(ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig().Speed), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----LoadMusicGameConfig----"), ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId),
            e = RhythmSubLevelById_1.configRhythmSubLevelById.GetConfig(e),
            i = MusicGameDataById_1.configMusicGameDataById.GetConfig(e?.JsonId ?? 10),
            e = (this.uMC = e?.Guide ?? [], ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.StartCameraConfig),
            e = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartPhase, e), this.z1f = -(i?.BgmOffset ?? 0) + e.Time, this.BVg.NoteEventTimeOffset = e.Time, (0, puerts_1.$ref)(void 0)),
            i = (this.BVg?.ParseChartDataFromJson(i?.Data ?? "", e), this.H1C = (0, puerts_1.$unref)(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----StartRhythmGame End----"), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----AddGameEvent----"), this.BVg?.OnNoteResult.Add(this.YlC), this.BVg?.OnAllNotesFinished.Add(this.JpC), this.BVg?.OnFeverStateChanged.Add(this.i_C), this.BVg?.OnHiddenScoreLevelChanged.Add(this.r_C), this.BVg?.OnFeverScoreChanged.Add(this.o_C), this.BVg?.OnJumpEvent.Add(this.VcC), this.BVg?.OnTrackSwitched.Add(this.jcC), this.BVg?.OnHoldScoreUpdated.Add(this.jdC), this.BVg?.OnGameEvent.Add(this.cMC), this.BVg?.JudgementSystem?.OnTunnelFlickSwitch.Add(this.HcC), this.BVg?.JudgementSystem?.OnLineHitTrigger.Add(this.$dC), this.BVg?.JudgementSystem?.OnAutoJudgeCountChange.Add(this.sSC), this.BVg?.JudgementSystem?.OnHoldNoteInputReleased.Add(this.yEC), this.BVg?.JudgementSystem?.OnHoldNoteTimeout.Add(this.yEC), this.aSC = this.BVg?.JudgementSystem?.IsDisableRecordUpLoad() ?? !1, this.myC(), this.TIC = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.MotionBlur.Amount"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.MotionBlur.Amount 0"), this.qVg = TickSystem_1.TickSystem.Add(this.OVg, "RhythmGameManager", 0, !0).Id, this.BVg.JudgementSystem.GetRemainUpgradeRatingCount());
        UiManager_1.UiManager.OpenView("RhythmShipGameView", {
            RoleId: t,
            AutoJudgeCount: i
        }), this.zpC(), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_START_EVENT_NAME), this.ZpC()
    }
    static myC() {
        var t = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.StartCameraConfig,
            e = t.Time * ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig().Speed,
            i = this.zie.D_GetLocationAtDistanceAlongSpline(e, 1),
            h = new UE.TransformDouble;
        h.SetLocation(i);
        i = this.zie.GetRotationAtDistanceAlongSpline(e, 1).Quaternion();
        h.SetRotation(i), this.j3g = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_START_EFFECT, "[RhythmGameController] Spawn Start Effect"), this.RhythmGameTimerSystem.Delay(() => {
            RhythmGameShipController_1.RhythmGameShipController.SpawnStartTrailEffect(), this.PlayerCanInput = !0
        }, 1e3 * t.Time), this.RhythmGameTimerSystem.Delay(() => {
            -1 !== this.j3g && (EffectSystem_1.EffectSystem.StopEffectById(this.j3g, "[RhythmGameController] Stop Start Effect", !1), this.j3g = -1)
        }, 1e3 * (t.Time + 2))
    }
    static zpC() {
        this.Y0C && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "PlayMusic", ["curLevelConfig.Music", this.Y0C]), this.X0C = AudioSystem_1.AudioSystem.PostEvent(this.Y0C, void 0, {
            CallbackHandler: t => {
                var e, i;
                7 === t ? this.RvC || (AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 1, {
                    TransitionDuration: 0
                }), AudioSystem_1.AudioSystem.SeekOnEvent(this.Y0C, 0, {
                    Handle: this.X0C
                }), this.tTC = !0) : 8 === t && (this.tTC ? this.tTC = !1 : (this.iTC++, this.iTC < SYNC_TIME_BEAT_COUNT || (this.iTC = 0, t = 1e3 * this.CurrentPlayedTime(), e = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.X0C) ?? 0, this.ApplyAudioTimeOffset(i = e - t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "MusicSyncBeat", ["GameMusicTime", t], ["AudioTime", e], ["Offset", i]))))
            },
            CallbackMask: 1048960
        }))
    }
    static ZpC() {
        this.BVg?.StartGame(), this.RhythmGameTimerSystem.Delay(() => {
            AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 2, {
                TransitionDuration: 0
            }), this.RvC = !0
        }, 1e3 * this.z1f)
    }
    static JV() {
        this.Hnr && this.Hnr.IsValid() && (ActorSystem_1.ActorSystem.Put("RhythmGameController.ClearCacheSpline", this.Hnr), this.Hnr = void 0), this.UVg && this.UVg.IsValid() && (ActorSystem_1.ActorSystem.Put("RhythmGameController.ClearCacheShip", this.UVg), this.UVg = void 0), this.zie && this.zie.IsValid() && (this.zie = void 0), this.BVg && this.BVg.IsValid() && (this.BVg.Cleanup(), this.BVg = void 0), this.kVg && (ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent.ExitSpecialGameplayCamera(), this.kVg = !1), -1 !== this.j3g && (EffectSystem_1.EffectSystem.StopEffectById(this.j3g, "[RhythmGameController] Stop Start Effect", !1), this.j3g = -1), this.qVg !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.qVg), this.qVg = TickSystem_1.TickSystem.InvalidId), RhythmGameShipController_1.RhythmGameShipController.Release(), this.RvC = !1, ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex = 0, this.IVu(), this.hSC(), this.X2n = !1, this.uMC = [], this.dMC = 0, this.rTC = !1, this.oTC = 0
    }
    static GetRhythmGameShipController() {
        return this.BVg?.ShipController
    }
    static OnPlayerInputDown(t) {
        4 === t && (this.IIC = !0), this.PlayerCanInput && this.BVg?.OnPlayerInputDown(t)
    }
    static OnPlayerInputUp(t) {
        4 === t && (this.IIC = !1), this.PlayerCanInput && this.BVg?.OnPlayerInputUp(t)
    }
    static SEC(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "[PlayHitAudioEvent] Hit", ["noteType", e]);
        const i = Time_1.Time.Now;
        var t = t => AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
            CallbackHandler: t => {
                3 === t && (t = Time_1.Time.Now - i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RhythmGame", 31, "[PlayHitAudioEvent] play audio", ["noteType", e], ["duration", t])
            },
            CallbackMask: 8
        });
        switch (e) {
            case 9:
                t(RhythmGameModel_1.RHYTHM_GAME_LINE_EVENT_NAME);
                break;
            case 10:
                0 !== this.MEC && AudioSystem_1.AudioSystem.ExecuteAction(this.MEC, 0, {
                    TransitionDuration: 0
                }), this.MEC = t(RhythmGameModel_1.RHYTHM_GAME_LINE_HOLD_EVENT_NAME);
                break;
            case 11:
                t(RhythmGameModel_1.RHYTHM_GAME_LINE_HIT_EVENT_NAME);
                break;
            case 7:
            case 8:
                t(RhythmGameModel_1.RHYTHM_GAME_FLICK_EVENT_NAME);
                break;
            default:
                t(RhythmGameModel_1.RHYTHM_GAME_HIT_EVENT_NAME)
        }
    }
    static GetCurrentBeatDurationMs() {
        return 60 / this.BVg.CurrentBPM * 1e3
    }
    static StopRhythmGame() {
        this.OnStopRhythmGame(), 0 !== this.X0C && (AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 0, {
            TransitionDuration: 0
        }), this.X0C = 0)
    }
    static SetShipSpeed(t) {
        this.BVg?.SetShipMovementSpeed(t)
    }
    static PauseGame() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameEndCoolDown), this.X2n = !0, this.PlayerCanInput = !1, this.IIC = !1, this.BVg?.PauseGame(), this.lSC(), 0 !== this.X0C && AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 1, {
            TransitionDuration: 0
        }), 0 !== this.MEC && AudioSystem_1.AudioSystem.ExecuteAction(this.MEC, 1, {
            TransitionDuration: 0
        }), 0 !== this.EEC && AudioSystem_1.AudioSystem.ExecuteAction(this.EEC, 1, {
            TransitionDuration: 0
        })
    }
    static ResumeGame() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, () => {
            this.X2n = !1, this.PlayerCanInput = !0, this.BVg?.ResumeGame(), this._SC(), 0 !== this.X0C && (AudioSystem_1.AudioSystem.SeekOnEvent(this.Y0C, 1e3 * this.CurrentPlayedTime(), {
                Handle: this.X0C
            }), AudioSystem_1.AudioSystem.ExecuteAction(this.X0C, 2, {
                TransitionDuration: 0
            })), 0 !== this.MEC && AudioSystem_1.AudioSystem.ExecuteAction(this.MEC, 2, {
                TransitionDuration: 0
            }), 0 !== this.EEC && AudioSystem_1.AudioSystem.ExecuteAction(this.EEC, 2, {
                TransitionDuration: 0
            }), !this.IIC && this.BVg?.bLineKeyPressed && this.BVg?.OnPlayerInputUp(4)
        })
    }
    static CurrentPlayedTime() {
        var t = this.BVg?.GetGameplayTime() ?? 0;
        return t < this.z1f ? 0 : t - this.z1f
    }
    static ApplyAudioTimeOffset(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "ApplyAudioTimeOffset", ["offset", t]), this.oTC += t / 1e3, this.rTC = !0
    }
    static GetSplineActor() {
        return this.Hnr
    }
    static SetRhythmGameStatistics(t, e, i, h, a, o, r, s) {
        var m = this.BVg?.Statistics;
        m && (m.TotalScore = t, m.Accuracy = e, m.PerfectCount = i, m.GreatCount = h, m.GoodCount = a, m.BadCount = o, m.MissCount = r, m.MaxCombo = s, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, void 0, this.BVg?.Statistics))
    }
    static EVu() {
        this.RhythmGameTimerSystem && this.RhythmGameTimerSystem.Clear(), this.RhythmGameTimerSystem = new TimerSystem_1.TimerSystemInstance
    }
    static IVu() {
        this.RhythmGameTimerSystem && (this.RhythmGameTimerSystem.Clear(), this.RhythmGameTimerSystem = void 0)
    }
    static PlayRoleFeverAudio(t) {
        this.hSC();
        const e = AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
            CallbackMask: 1048577,
            CallbackHandler: t => {
                0 === t && this.uSC === e && this.hSC()
            }
        });
        this.uSC = e
    }
    static hSC() {
        0 !== this.uSC && (AudioSystem_1.AudioSystem.ExecuteAction(this.uSC, 0), this.uSC = 0)
    }
    static lSC() {
        0 !== this.uSC && AudioSystem_1.AudioSystem.ExecuteAction(this.uSC, 1)
    }
    static _SC() {
        0 !== this.uSC && AudioSystem_1.AudioSystem.ExecuteAction(this.uSC, 2)
    }
    static GetIsPause() {
        return this.X2n
    }
}
exports.RhythmGameController = RhythmGameController, (_a = RhythmGameController).UVg = void 0, RhythmGameController.Hnr = void 0, RhythmGameController.zie = void 0, RhythmGameController.BVg = void 0, RhythmGameController.kVg = !1, RhythmGameController.qVg = TickSystem_1.TickSystem.InvalidId, RhythmGameController.H1C = void 0, RhythmGameController.Y0C = void 0, RhythmGameController.j3g = -1, RhythmGameController.z1f = 0, RhythmGameController.X2n = !1, RhythmGameController.aSC = !1, RhythmGameController.RvC = !1, RhythmGameController.uMC = [], RhythmGameController._RC = !1, RhythmGameController.PlayerCanInput = !1, RhythmGameController.IIC = !1, RhythmGameController.X0C = 0, RhythmGameController.dMC = 0, RhythmGameController.MEC = 0, RhythmGameController.EEC = 0, RhythmGameController.TIC = -1, RhythmGameController.tTC = !0, RhythmGameController.iTC = 0, RhythmGameController.oTC = 0, RhythmGameController.rTC = !1, RhythmGameController.nTC = .005, RhythmGameController.nye = () => {
    _a.BTC = 0, 53 !== ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType ? (_a._RC = !1, _a.JV()) : (_a._RC = !0, _a.JV(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, _a.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, _a.$Ge), ControllerHolder_1.ControllerHolder.GameModeController.AddWorldDoneBlocker(async () => _a.LVg()))
}, RhythmGameController.cMC = t => {
    switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnGameEvent", ["event", t]), t) {
        case 3:
            _a.dMC < _a.uMC.length ? ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(_a.uMC[_a.dMC++]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnGameEvent out of range", ["GuideId length", _a.uMC.length], ["CurrentGuideId", _a.dMC]);
            break;
        case 5:
            RhythmGameShipController_1.RhythmGameShipController.StopLockIconEffect(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFreePhase, !0), ModelManager_1.ModelManager.RhythmGameModel.OnRoadMode = !1;
            break;
        case 1:
        case 4:
            RhythmGameShipController_1.RhythmGameShipController.SpawnLockIcon(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFreePhase, !1), ModelManager_1.ModelManager.RhythmGameModel.OnRoadMode = 1 === t
    }
}, RhythmGameController.OVg = t => {
    var e;
    _a.X2n || (_a.rTC && 0 !== _a.oTC && _a.BVg?.IsValid() && (e = Math.min(Math.abs(_a.oTC), _a.nTC) * Math.sign(_a.oTC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "TimeOffset accumulating", ["deltaOffset", e], ["remainingOffset", _a.oTC - e]), _a.BVg.GameplayTimeOffset += e, _a.oTC -= e, Math.abs(_a.oTC) < 1e-4) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "TimeOffset accumulation completed", ["finalCachedOffset", _a.oTC]), _a.oTC = 0, _a.rTC = !1), _a.BVg?.IsValid() && _a.BVg.Tick(t), _a.RhythmGameTimerSystem && _a.RhythmGameTimerSystem.Tick(t))
}, RhythmGameController.YlC = (t, e, i, h, a) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnNoteResult: ", ["noteIndex", t], ["noteType", e], ["result", i]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, i, _a.BVg?.Statistics), 4 !== i && (_a._fC(e, h, a), 3 !== e && 4 !== e || RhythmGameShipController_1.RhythmGameShipController.TriggerTunnelTranslationAnim(3 === e), RhythmGameShipController_1.RhythmGameShipController.TriggerHitLockEffect(), _a.SEC(e))
}, RhythmGameController.yEC = () => {
    0 !== _a.MEC && (AudioSystem_1.AudioSystem.ExecuteAction(_a.MEC, 0), _a.MEC = 0)
}, RhythmGameController.BTC = 0, RhythmGameController.i_C = t => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnFeverStateChanged", ["bFeverActive", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, t), t ? (0 !== _a.EEC && AudioSystem_1.AudioSystem.ExecuteAction(_a.EEC, 0, {
        TransitionDuration: 0
    }), _a.EEC = AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FEVER_LOOP_EVENT_NAME), _a.BTC++) : (0 !== _a.EEC && AudioSystem_1.AudioSystem.ExecuteAction(_a.EEC, 0), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FEVER_END_EVENT_NAME))
}, RhythmGameController.r_C = (t, e) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnHiddenScoreLevelChanged: ", ["newLevel", t - 1], ["oldLevel", e - 1]), ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex = t - 1, e < t ? AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_SPEED_UP_EVENT_NAME) : AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_SPEED_DOWN_EVENT_NAME)
}, RhythmGameController.o_C = (t, e) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnFeverScoreChanged: ", ["newScore", t], ["oldScore", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, t, e)
}, RhythmGameController.JpC = () => {
    var t = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.EndCameraConfig;
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameEndPhase, t), _a.RhythmGameTimerSystem.Delay(() => {
        _a.PlayerCanInput = !1
    }, LOCK_INPUT_AFTER_FINISH_TIME), .02 < t.Time ? _a.RhythmGameTimerSystem.Delay(() => {
        _a.OnStopRhythmGame()
    }, 1e3 * t.Time) : _a.OnStopRhythmGame()
}, RhythmGameController.OnStopRhythmGame = (t = !1) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnAllNotesFinished"), 0 !== _a.EEC && AudioSystem_1.AudioSystem.ExecuteAction(_a.EEC, 0);
    const i = Protocol_1.Aki.Protocol.Rzg.create();
    var h = _a.BVg?.Statistics,
        e = (i.SMs = h?.TotalScore ?? 0, h?.PerfectCount ?? 0),
        a = h?.GreatCount ?? 0,
        o = h?.GoodCount ?? 0,
        r = h?.BadCount ?? 0,
        s = h?.MissCount ?? 0,
        h = (i.Czg = [e, a, o, r, s], i.pzg = h?.MaxCombo ?? 0, i.n1C = _a.CurrentPlayedTime(), i.s1C = _a.BTC, ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId),
        h = RhythmSubLevelById_1.configRhythmSubLevelById.GetConfig(h)?.RatingJud1;
    if (StringUtils_1.StringUtils.IsBlank(h)) i.cJ_ = Protocol_1.Aki.Protocol.bzg.Proto_SSS;
    else {
        var m = JSON.parse(h);
        let t = 0,
            e = !1;
        for (; t < m.length; t++)
            if (i.SMs >= m[t]) {
                e = !0;
                break
            } e ? i.cJ_ = t + 1 : i.cJ_ = Protocol_1.Aki.Protocol.bzg.Proto_B
    }
    var h = e + a + o + r,
        n = _a.H1C?.Notes?.Num() ?? 1,
        _ = Math.round(h / n * 1e4);
    i.gzg = Math.round(h / n * 1e4), i.vzg = _;
    const l = new Map([
        [0, s],
        [1, r],
        [2, o],
        [3, a],
        [4, e]
    ]);
    h = e === n, s = i.pzg === n;
    t ? RhythmShipController_1.RhythmShipController.RhythmSettleRequest(ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId, Protocol_1.Aki.Protocol.Pzg.eWc, i, l, _a.aSC, t) : UiManager_1.UiManager.OpenView("RhythmShipGameEndTipView", {
        Level: i.cJ_,
        IsFp: h,
        IsFc: s,
        Accuracy: _ / 100,
        Callback: () => {
            RhythmShipController_1.RhythmShipController.RhythmSettleRequest(ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId, Protocol_1.Aki.Protocol.Pzg.Zbs, i, l, _a.aSC)
        }
    })
}, RhythmGameController.HcC = t => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnTunnelFlickSwitch", ["bToLeft", t]), RhythmGameShipController_1.RhythmGameShipController.TriggerRollAnim(t)
}, RhythmGameController.$dC = () => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnLineHitTrigger"), RhythmGameShipController_1.RhythmGameShipController.TriggerLineHit()
}, RhythmGameController.VcC = t => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnJumpEvent", ["beatDurationMs", t]), RhythmGameShipController_1.RhythmGameShipController.TriggerJumpAnim()
}, RhythmGameController.jcC = (t, e) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnTrackSwitched", ["newTrackIndex", t], ["oldTrackIndex", e]), RhythmGameShipController_1.RhythmGameShipController.TriggerTranslationAnim(t < e)
}, RhythmGameController.jdC = (t, e) => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnHoldScoreUpdated", ["newHoldScore", t], ["oldHoldScore", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, void 0, _a.BVg?.Statistics)
}, RhythmGameController._fC = (t, e, i) => {
    let h = RhythmGameModel_1.rhythmGameHitResultEffect[t];
    ModelManager_1.ModelManager.RhythmGameModel.OnRoadMode || 9 !== t || (h = [RhythmGameModel_1.RHYTHM_GAME_TUNNEL_LINE_HIT_EFFECT]);
    t = RhythmGameModel_1.rhythmGameHitResultExternalEffect[t];
    if (0 !== h.length || !StringUtils_1.StringUtils.IsBlank(t)) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "PlayHitResultEffect", ["worldPosition", e], ["rotation", i], ["effectPath", h]);
        var a = new UE.TransformDouble;
        a.SetLocation(e ?? new UE.VectorDouble), a.SetRotation(i ?? new UE.Quat);
        for (const o of h) StringUtils_1.StringUtils.IsBlank(o) || EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, a, o, "PlayHitResultEffect");
        !StringUtils_1.StringUtils.IsBlank(t) && (e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, a, t, "PlayHitResultEffect"), i = EffectSystem_1.EffectSystem.GetEffectActor(e)) && i.K2_AttachToComponent(_a.UVg.SkeletalMesh, void 0, 2, 2, 2, !1)
    }
}, RhythmGameController.sSC = t => {
    Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 58, "OnAutoJudgeCountChange", ["autoJudgeCount", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, t)
}, RhythmGameController.FQe = (t, e) => {
    "RhythmShipPauseView" !== t && "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || _a.PauseGame()
}, RhythmGameController.$Ge = (t, e) => {
    "RhythmShipPauseView" !== t && "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || _a.ResumeGame()
}, RhythmGameController.RhythmGameTimerSystem = void 0, RhythmGameController.uSC = 0;
//# sourceMappingURL=RhythmGameController.js.map