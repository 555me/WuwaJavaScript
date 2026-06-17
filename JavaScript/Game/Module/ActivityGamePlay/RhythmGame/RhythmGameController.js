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
    LOCK_INPUT_AFTER_FINISH_TIME = 300;
class RhythmGameController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    static OnLeaveLevel() {
        return this.Ipp && (0 !== this.fVC && (AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 0, {
                TransitionDuration: 0
            }), this.fVC = 0), 0 !== this.BHC && (AudioSystem_1.AudioSystem.ExecuteAction(this.BHC, 0, {
                TransitionDuration: 0
            }), this.BHC = 0), 0 !== this.kHC && (AudioSystem_1.AudioSystem.ExecuteAction(this.kHC, 0, {
                TransitionDuration: 0
            }), this.kHC = 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OpenView, this.FQe) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1
            .EventSystem.Has(EventDefine_1.EEventName.CloseView, this.$Ge) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.CloseView, this.$Ge), this.Ipp = !1), super.OnLeaveLevel()
    }
    static async t7g() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "StartRhythmGame");
        var t = ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId,
            t = RhythmShipLevelById_1.configRhythmShipLevelById.GetConfig(t);
        this.CVC = t?.Music, AudioSystem_1.AudioSystem.PreloadAudioEvent(this.CVC), await this.i7g();
        let e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.CurrentRole ?? 0;
        ModelManager_1.ModelManager.RhythmShipModel.GetCurrentLevelIsMainLine() && (e = 0), this.r7g(e)
    }
    static async i7g() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "LoadRhythmGameSceneItemAsync");
        var t = [];
        t.push(this.o7g()), t.push(this.n7g()), await Promise.all(t)
    }
    static async o7g() {
        const t = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_Plane_C", () => {
            this.s7g = ActorSystem_1.ActorSystem.Get(UE.BP_Plane_C.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble), this.s7g ? (Info_1.Info.IsPlayInEditor && this.s7g
                .SetActorLabel("RhythmGameShipActor"), t.SetResult(!0)) : t.SetResult(!1)
        }), t.Promise
    }
    static async n7g() {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(RHYTHM_GAME_CONFIG_PATH, UE.BP_RhythmGameConfig_C,
        t => {
            t ? (t.Config.GlobalTimeOffset = 0, ModelManager_1.ModelManager.RhythmGameModel
                .RhythmGameConfig = t, ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling = t
                .Config.FeverScoreMax ?? 500, ModelManager_1.ModelManager.RhythmGameModel
                .InitializeScoreMultipliers(), e.SetResult(!0)) : e.SetResult(!1)
        }), e.Promise
    }
    static r7g(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----[StartRhythmGameInternal]----"), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----InitTimerSystem----"), this.EVu(), Log_1
            .Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----InitializeRhythmGameShipController----"),
            this.s7g && RhythmGameShipController_1.RhythmGameShipController.Initialize(this.s7g), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----FindSplineEntity----"), this.Hnr =
            ActorSystem_1.ActorSystem.Get(TsGameSplineActor_1.default.StaticClass(), MathUtils_1.MathUtils
                .DefaultTransformDouble), this.zie = GameSplineUtils_1.GameSplineUtils
            .InitGameSplineBySplineEntity(SPLINE_ENTITY_ID, this.Hnr), ModelManager_1.ModelManager
            .RhythmGameModel.CurSplineComponent = this.zie, ModelManager_1.ModelManager.RhythmGameModel
            .SplineLocation.FromUeVector(this.Hnr.D_K2_GetActorLocation()), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("RhythmGame", 31, "----FindRhythmGameManagerActor----"), this.h7g = UE
            .KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                .KuroRhythmGameManager.StaticClass()), ModelManager_1.ModelManager.RhythmGameModel
            .RhythmGameConfig.Config.GlobalTimeOffset += ModelManager_1.ModelManager.RhythmShipModel
            .LocalCalibrationValue / 1e3, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31,
                "----StartRhythmGame----");
        var e = RhythmGameUtil_1.RhythmGameUtil.GetRhythmGameSkillEffectParam(t),
            e = (this.h7g?.InitializeGame(ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.Config, (
                    0, puerts_1.$ref)(e), this.s7g, this.zie), ModelManager_1.ModelManager.RhythmGameModel
                .ForceTargetActor = this.s7g, ControllerHolder_1.ControllerHolder.CameraController.MainModel
                .FightCamera.LogicComponent.EnterSpecialGameplayCamera(2), this.l7g = !0, this.h7g
                ?.SetShipMovementSpeed(ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()
                    .Speed), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31,
                    "----LoadMusicGameConfig----"), ModelManager_1.ModelManager.RhythmShipModel
                .RhythmShipSubLevelId),
            e = RhythmSubLevelById_1.configRhythmSubLevelById.GetConfig(e),
            i = MusicGameDataById_1.configMusicGameDataById.GetConfig(e?.JsonId ?? 10),
            e = (this.pVC = e?.Guide ?? [], ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig
                .StartCameraConfig),
            e = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartPhase, e), this
                .z1f = -(i?.BgmOffset ?? 0) + e.Time, this.h7g.NoteEventTimeOffset = e.Time, (0, puerts_1.$ref)(
                    void 0)),
            i = (this.h7g?.ParseChartDataFromJson(i?.Data ?? "", e), this.YpC = (0, puerts_1.$unref)(e), Log_1
                .Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----StartRhythmGame End----"), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----AddGameEvent----"), this.h7g?.OnNoteResult
                .Add(this.ouC), this.h7g?.OnAllNotesFinished.Add(this.vVC), this.h7g?.OnFeverStateChanged.Add(
                    this.JpC), this.h7g?.OnHiddenScoreLevelChanged.Add(this.ZpC), this.h7g?.OnFeverScoreChanged
                .Add(this.evC), this.h7g?.OnJumpEvent.Add(this.iMC), this.h7g?.OnTrackSwitched.Add(this.oMC),
                this.h7g?.OnHoldScoreUpdated.Add(this.BbC), this.h7g?.OnGameEvent.Add(this.yVC), this.h7g
                ?.JudgementSystem?.OnTunnelFlickSwitch.Add(this.rMC), this.h7g?.JudgementSystem
                ?.OnLineHitTrigger.Add(this.kbC), this.h7g?.JudgementSystem?.OnAutoJudgeCountChange.Add(this
                    .SVC), this.h7g?.JudgementSystem?.OnHoldNoteInputReleased.Add(this.DHC), this.h7g
                ?.JudgementSystem?.OnHoldNoteTimeout.Add(this.DHC), this.h7g?.JudgementSystem?.OnHoldNoteTimeout
                .Add(this.YHC), this.MVC = this.h7g?.JudgementSystem?.IsDisableRecordUpLoad() ?? !1, this.EVC(),
                this._7g = TickSystem_1.TickSystem.Add(this.u7g, "RhythmGameManager", 0, !0)
                .Id, this.h7g.JudgementSystem.GetRemainUpgradeRatingCount());
        UiManager_1.UiManager.OpenView("RhythmShipGameView", {
                RoleId: t,
                AutoJudgeCount: i
            }), this.IVC(), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_START_EVENT_NAME),
            this.TVC()
    }
    static EVC() {
        var t = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.StartCameraConfig,
            e = t.Time * ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()
            .Speed,
            i = this.zie.D_GetLocationAtDistanceAlongSpline(e, 1),
            h = new UE.TransformDouble;
        h.SetLocation(i);
        i = this.zie.GetRotationAtDistanceAlongSpline(e, 1)
            .Quaternion();
        h.SetRotation(i), this.h4g = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h,
                RhythmGameModel_1.RHYTHM_GAME_START_EFFECT, "[RhythmGameController] Spawn Start Effect"), this
            .RhythmGameTimerSystem.Delay(() => {
                RhythmGameShipController_1.RhythmGameShipController.SpawnStartTrailEffect(), this
                    .PlayerCanInput = !0
            }, 1e3 * t.Time), this.RhythmGameTimerSystem.Delay(() => {
                -1 !== this.h4g && (EffectSystem_1.EffectSystem.StopEffectById(this.h4g,
                    "[RhythmGameController] Stop Start Effect", !1), this.h4g = -1)
            }, 1e3 * (t.Time + 2))
    }
    static IVC() {
        this.CVC && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "PlayMusic", [
            "curLevelConfig.Music", this.CVC
        ]), this.fVC = AudioSystem_1.AudioSystem.PostEvent(this.CVC, void 0, {
            CallbackHandler: t => {
                7 !== t || this.RVC || (AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 1, {
                    TransitionDuration: 0
                }), AudioSystem_1.AudioSystem.SeekOnEvent(this.CVC, 0, {
                    Handle: this.fVC
                }))
            },
            CallbackMask: 128
        }))
    }
    static TVC() {
        this.h7g?.StartGame(), this.RhythmGameTimerSystem.Delay(() => {
            AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 2, {
                TransitionDuration: 0
            }), this.RVC = !0
        }, 1e3 * this.z1f)
    }
    static JV() {
        this.Hnr && this.Hnr.IsValid() && (ActorSystem_1.ActorSystem.Put(
                "RhythmGameController.ClearCacheSpline", this.Hnr), this.Hnr = void 0), this.s7g && this.s7g
            .IsValid() && (ActorSystem_1.ActorSystem.Put("RhythmGameController.ClearCacheShip", this.s7g), this
                .s7g = void 0), this.zie && this.zie.IsValid() && (this.zie = void 0), this.h7g && this.h7g
            .IsValid() && (this.h7g.Cleanup(), this.h7g = void 0), this.l7g && (ControllerHolder_1
                .ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
                .ExitSpecialGameplayCamera(), this.l7g = !1), -1 !== this.h4g && (EffectSystem_1.EffectSystem
                .StopEffectById(this.h4g, "[RhythmGameController] Stop Start Effect", !1), this.h4g = -1), this
            ._7g !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this._7g), this._7g =
                TickSystem_1.TickSystem.InvalidId), RhythmGameShipController_1.RhythmGameShipController
            .Release(), this.RVC = !1, ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex = 0,
            this.IVu(), this.bVC(), this.X2n = !1, this.pVC = [], this.AVC = 0, this.QQC = !1, this.XQC = 0
    }
    static GetOffsetFromMusic() {
        var t, e, i;
        this.RVC && this.fVC && 0 !== this.fVC && !this.X2n && (t = 1e3 * this.CurrentPlayedTime(), void 0 === (
                e = AudioSystem_1.AudioSystem.GetSourcePlayPositionWithExtrapolation(this.fVC, !0)) ? Log_1
            .Log.CheckWarn() && Log_1.Log.Warn("RhythmGame", 31, "audioTime is undefined") : (i = e - t,
                500 < Math.abs(i) ? (Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                        "GetOffsetFromMusic Offset too large", ["Offset", i]), this.XQC = 0, this.QQC = !1,
                    this.h7g.GameplayTimeOffset += i / 1e3) : this.ApplyAudioTimeOffset(i), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "MusicSyncBeat", ["GameMusicTime", t], [
                    "AudioTime", e
                ], ["Offset", i])))
    }
    static GetRhythmGameShipController() {
        return this.h7g?.ShipController
    }
    static OnPlayerInputDown(t) {
        4 === t && (this.IjC = !0), this.PlayerCanInput && this.h7g?.OnPlayerInputDown(t)
    }
    static OnPlayerInputUp(t) {
        4 === t && (this.IjC = !1), this.PlayerCanInput && this.h7g?.OnPlayerInputUp(t)
    }
    static xHC(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "[PlayHitAudioEvent] Hit", ["noteType", e]);
        const i = Time_1.Time.Now;
        var t = t => AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
            CallbackHandler: t => {
                3 === t && (t = Time_1.Time.Now - i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                    "RhythmGame", 31, "[PlayHitAudioEvent] play audio", ["noteType", e], [
                        "duration", t
                    ])
            },
            CallbackMask: 8
        });
        switch (e) {
            case 9:
                t(RhythmGameModel_1.RHYTHM_GAME_LINE_EVENT_NAME);
                break;
            case 10:
                0 !== this.BHC && AudioSystem_1.AudioSystem.ExecuteAction(this.BHC, 0, {
                    TransitionDuration: 0
                }), this.BHC = t(RhythmGameModel_1.RHYTHM_GAME_LINE_HOLD_EVENT_NAME);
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
        return 60 / this.h7g.CurrentBPM * 1e3
    }
    static StopRhythmGame() {
        this.OnStopRhythmGame(), 0 !== this.fVC && (AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 0, {
            TransitionDuration: 0
        }), this.fVC = 0)
    }
    static SetShipSpeed(t) {
        this.h7g?.SetShipMovementSpeed(t)
    }
    static PauseGame() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameEndCoolDown), this.X2n = !0, this
            .PlayerCanInput = !1, this.IjC = !1, this.h7g?.PauseGame(), this.LVC(), 0 !== this.fVC &&
            AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 1, {
                TransitionDuration: 0
            }), 0 !== this.BHC && AudioSystem_1.AudioSystem.ExecuteAction(this.BHC, 1, {
                TransitionDuration: 0
            }), 0 !== this.kHC && AudioSystem_1.AudioSystem.ExecuteAction(this.kHC, 1, {
                TransitionDuration: 0
            })
    }
    static ResumeGame() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, () => {
            this.X2n = !1, this.PlayerCanInput = !0, this.h7g?.ResumeGame(), this.wVC(), 0 !== this
                .fVC && (AudioSystem_1.AudioSystem.SeekOnEvent(this.CVC, 1e3 * this
            .CurrentPlayedTime(), {
                    Handle: this.fVC
                }), AudioSystem_1.AudioSystem.ExecuteAction(this.fVC, 2, {
                    TransitionDuration: 0
                })), 0 !== this.BHC && AudioSystem_1.AudioSystem.ExecuteAction(this.BHC, 2, {
                    TransitionDuration: 0
                }), 0 !== this.kHC && AudioSystem_1.AudioSystem.ExecuteAction(this.kHC, 2, {
                    TransitionDuration: 0
                }), !this.IjC && this.h7g?.bLineKeyPressed && this.h7g?.OnPlayerInputUp(4)
        })
    }
    static CurrentPlayedTime() {
        var t = this.h7g?.GetGameplayTime() ?? 0;
        return t < this.z1f ? 0 : t - this.z1f
    }
    static ApplyAudioTimeOffset(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "ApplyAudioTimeOffset", ["offset", t /
            1e3]), this.XQC = t / 1e3, this.QQC = !0
    }
    static GetSplineActor() {
        return this.Hnr
    }
    static SetRhythmGameStatistics(t, e, i, h, a, o, r, s) {
        var m = this.h7g?.Statistics;
        m && (m.TotalScore = t, m.Accuracy = e, m.PerfectCount = i, m.GreatCount = h, m.GoodCount = a, m
            .BadCount = o, m.MissCount = r, m.MaxCombo = s, EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.OnRhythmGameNoteResultUpdate, void 0, this.h7g?.Statistics))
    }
    static EVu() {
        this.RhythmGameTimerSystem && this.RhythmGameTimerSystem.Clear(), this.RhythmGameTimerSystem =
            new TimerSystem_1.TimerSystemInstance
    }
    static IVu() {
        this.RhythmGameTimerSystem && (this.RhythmGameTimerSystem.Clear(), this.RhythmGameTimerSystem = void 0)
    }
    static PlayRoleFeverAudio(t) {
        this.bVC();
        const e = AudioSystem_1.AudioSystem.PostEvent(t, void 0, {
            CallbackMask: 1,
            CallbackHandler: t => {
                0 === t && this.PVC === e && this.bVC()
            }
        });
        this.PVC = e
    }
    static bVC() {
        0 !== this.PVC && (AudioSystem_1.AudioSystem.ExecuteAction(this.PVC, 0), this.PVC = 0)
    }
    static LVC() {
        0 !== this.PVC && AudioSystem_1.AudioSystem.ExecuteAction(this.PVC, 1)
    }
    static wVC() {
        0 !== this.PVC && AudioSystem_1.AudioSystem.ExecuteAction(this.PVC, 2)
    }
    static GetIsPause() {
        return this.X2n
    }
}
exports.RhythmGameController = RhythmGameController, (_a = RhythmGameController)
    .s7g = void 0, RhythmGameController.Hnr = void 0, RhythmGameController.zie = void 0, RhythmGameController.h7g =
    void 0, RhythmGameController.l7g = !1, RhythmGameController._7g = TickSystem_1.TickSystem.InvalidId,
    RhythmGameController.YpC = void 0, RhythmGameController.CVC = void 0, RhythmGameController.h4g = -1,
    RhythmGameController.z1f = 0, RhythmGameController.X2n = !1, RhythmGameController.MVC = !1, RhythmGameController
    .RVC = !1, RhythmGameController.pVC = [], RhythmGameController.Ipp = !1, RhythmGameController.PlayerCanInput = !1,
    RhythmGameController.IjC = !1, RhythmGameController.fVC = 0, RhythmGameController.AVC = 0, RhythmGameController
    .BHC = 0, RhythmGameController.kHC = 0, RhythmGameController.XQC = 0, RhythmGameController.QQC = !1,
    RhythmGameController.YQC = .3, RhythmGameController.nye = () => {
        _a.TZC = 0, 53 !== ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType ? (_a.Ipp = !1, _a
        .JV()) : (_a.Ipp = !0, _a.JV(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, _a.FQe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, _a.$Ge), ControllerHolder_1
            .ControllerHolder.GameModeController.AddWorldDoneBlocker(async () => _a.t7g()))
    }, RhythmGameController.yVC = t => {
        switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnGameEvent", ["event", t]), t) {
            case 3:
                _a.AVC < _a.pVC.length ? ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(_a.pVC[_a
                    .AVC++]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnGameEvent out of range",
                    ["GuideId length", _a.pVC.length], ["CurrentGuideId", _a.AVC]);
                break;
            case 5:
                RhythmGameShipController_1.RhythmGameShipController.StopLockIconEffect(), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnRhythmGameFreePhase, !0), ModelManager_1.ModelManager
                    .RhythmGameModel.OnRoadMode = !1;
                break;
            case 1:
            case 4:
                RhythmGameShipController_1.RhythmGameShipController.SpawnLockIcon(), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnRhythmGameFreePhase, !1), ModelManager_1.ModelManager.RhythmGameModel
                    .OnRoadMode = 1 === t
        }
    }, RhythmGameController.u7g = t => {
        var e;
        _a.X2n || (_a.GetOffsetFromMusic(), _a.QQC && 0 !== _a.XQC && _a.h7g?.IsValid() && (e = Math.min(Math.abs(_a
                .XQC), _a.YQC * t / 1e3) * Math.sign(_a.XQC), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "RhythmGame", 31, "TimeOffset accumulating", ["deltaOffset", e], ["remainingOffset", _a.XQC - e]
                ), _a.h7g.GameplayTimeOffset += e, _a.XQC -= e, Math.abs(_a.XQC) < 1e-4) && (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("RhythmGame", 31, "TimeOffset accumulation completed", [
                    "finalCachedOffset", _a.XQC
                ]), _a.XQC = 0, _a.QQC = !1), _a.h7g?.IsValid() && _a.h7g.Tick(t), _a.RhythmGameTimerSystem && _a
            .RhythmGameTimerSystem.Tick(t))
    }, RhythmGameController.ouC = (t, e, i, h, a) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnNoteResult: ", ["noteIndex", t], ["noteType", e], [
            "result", i
        ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, i, _a.h7g
            ?.Statistics), 4 !== i && (_a.wwC(e, h, a), 3 !== e && 4 !== e || RhythmGameShipController_1
            .RhythmGameShipController.TriggerTunnelTranslationAnim(3 === e), RhythmGameShipController_1
            .RhythmGameShipController.TriggerHitLockEffect(), _a.xHC(e))
    }, RhythmGameController.DHC = () => {
        0 !== _a.BHC && (AudioSystem_1.AudioSystem.ExecuteAction(_a.BHC, 0), _a.BHC = 0)
    }, RhythmGameController.TZC = 0, RhythmGameController.YHC = () => {
        AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_LINE_EVENT_NAME)
    }, RhythmGameController.JpC = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnFeverStateChanged", ["bFeverActive", t]),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, t), t ? (0 !== _a
                .kHC && AudioSystem_1.AudioSystem.ExecuteAction(_a.kHC, 0, {
                    TransitionDuration: 0
                }), _a.kHC = AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FEVER_LOOP_EVENT_NAME),
                _a.TZC++) : (0 !== _a.kHC && AudioSystem_1.AudioSystem.ExecuteAction(_a.kHC, 0), AudioSystem_1
                .AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FEVER_END_EVENT_NAME))
    }, RhythmGameController.ZpC = (t, e) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnHiddenScoreLevelChanged: ", ["newLevel", t - 1], [
                "oldLevel", e - 1
            ]), ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex = t - 1, e < t ? AudioSystem_1
            .AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_SPEED_UP_EVENT_NAME) : AudioSystem_1.AudioSystem
            .PostEvent(RhythmGameModel_1.RHYTHM_GAME_SPEED_DOWN_EVENT_NAME)
    }, RhythmGameController.evC = (t, e) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnFeverScoreChanged: ", ["newScore", t], ["oldScore",
            e
        ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, t, e)
    }, RhythmGameController.vVC = () => {
        var t = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.EndCameraConfig;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameEndPhase, t), _a.RVC = !1, _a
            .RhythmGameTimerSystem.Delay(() => {
                _a.PlayerCanInput = !1
            }, LOCK_INPUT_AFTER_FINISH_TIME), .02 < t.Time ? _a.RhythmGameTimerSystem.Delay(() => {
                _a.OnStopRhythmGame()
            }, 1e3 * t.Time) : _a.OnStopRhythmGame()
    }, RhythmGameController.OnStopRhythmGame = (t = !1) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnAllNotesFinished"), 0 !== _a.kHC && AudioSystem_1
            .AudioSystem.ExecuteAction(_a.kHC, 0);
        const i = Protocol_1.Aki.Protocol.aeC.create();
        var h = _a.h7g?.Statistics,
            e = (i.SMs = h?.TotalScore ?? 0, h?.PerfectCount ?? 0),
            a = h?.GreatCount ?? 0,
            o = h?.GoodCount ?? 0,
            r = h?.BadCount ?? 0,
            s = h?.MissCount ?? 0,
            h = (i.zZg = [e, a, o, r, s], i.ZZg = h?.MaxCombo ?? 0, i.yuC = _a.CurrentPlayedTime(), i.SuC = _a.TZC,
                ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId),
            h = RhythmSubLevelById_1.configRhythmSubLevelById.GetConfig(h)
            ?.RatingJud1;
        if (StringUtils_1.StringUtils.IsBlank(h)) i.cJ_ = Protocol_1.Aki.Protocol.leC.Proto_SSS;
        else {
            var m = JSON.parse(h);
            let t = 0,
                e = !1;
            for (; t < m.length; t++)
                if (i.SMs >= m[t]) {
                    e = !0;
                    break
                } e ? i.cJ_ = t + 1 : i.cJ_ = Protocol_1.Aki.Protocol.leC.Proto_B
        }
        var h = e + a + o + r,
            n = _a.YpC?.Notes?.Num() ?? 1,
            _ = Math.round(h / n * 1e4);
        i.JZg = Math.round(h / n * 1e4), i.eeC = _;
        const l = new Map([
            [0, s],
            [1, r],
            [2, o],
            [3, a],
            [4, e]
        ]);
        h = e === n, s = i.ZZg === n;
        t ? RhythmShipController_1.RhythmShipController.RhythmSettleRequest(ModelManager_1.ModelManager.RhythmShipModel
                .RhythmShipSubLevelId, Protocol_1.Aki.Protocol.ueC.eWc, i, l, _a.MVC, t) : UiManager_1.UiManager
            .OpenView("RhythmShipGameEndTipView", {
                Level: i.cJ_,
                IsFp: h,
                IsFc: s,
                Accuracy: _ / 100,
                Callback: () => {
                    RhythmShipController_1.RhythmShipController.RhythmSettleRequest(ModelManager_1.ModelManager
                        .RhythmShipModel.RhythmShipSubLevelId, Protocol_1.Aki.Protocol.ueC.Zbs, i, l, _a.MVC
                        )
                }
            })
    }, RhythmGameController.rMC = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnTunnelFlickSwitch", ["bToLeft", t]),
            RhythmGameShipController_1.RhythmGameShipController.TriggerRollAnim(t)
    }, RhythmGameController.kbC = () => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnLineHitTrigger"), RhythmGameShipController_1
            .RhythmGameShipController.TriggerLineHit()
    }, RhythmGameController.iMC = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnJumpEvent", ["beatDurationMs", t]),
            RhythmGameShipController_1.RhythmGameShipController.TriggerJumpAnim()
    }, RhythmGameController.oMC = (t, e) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnTrackSwitched", ["newTrackIndex", t], [
            "oldTrackIndex", e
        ]), RhythmGameShipController_1.RhythmGameShipController.TriggerTranslationAnim(t < e)
    }, RhythmGameController.BbC = (t, e) => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnHoldScoreUpdated", ["newHoldScore", t], [
            "oldHoldScore", e
        ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, void 0, _a.h7g
            ?.Statistics)
    }, RhythmGameController.wwC = (t, e, i) => {
        let h = RhythmGameModel_1.rhythmGameHitResultEffect[t];
        ModelManager_1.ModelManager.RhythmGameModel.OnRoadMode || 9 !== t || (h = [RhythmGameModel_1
            .RHYTHM_GAME_TUNNEL_LINE_HIT_EFFECT
        ]);
        t = RhythmGameModel_1.rhythmGameHitResultExternalEffect[t];
        if (0 !== h.length || !StringUtils_1.StringUtils.IsBlank(t)) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "PlayHitResultEffect", ["worldPosition", e], [
                "rotation", i
            ], ["effectPath", h]);
            var a = new UE.TransformDouble;
            a.SetLocation(e ?? new UE.VectorDouble), a.SetRotation(i ?? new UE.Quat);
            for (const o of h) StringUtils_1.StringUtils.IsBlank(o) || EffectSystem_1.EffectSystem.SpawnEffect(
                GlobalData_1.GlobalData.World, a, o, "PlayHitResultEffect");
            !StringUtils_1.StringUtils.IsBlank(t) && (e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                .GlobalData.World, a, t, "PlayHitResultEffect"), i = EffectSystem_1.EffectSystem.GetEffectActor(
                e)) && i.K2_AttachToComponent(_a.s7g.SkeletalMesh, void 0, 2, 2, 2, !1)
        }
    }, RhythmGameController.SVC = t => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 58, "OnAutoJudgeCountChange", ["autoJudgeCount", t]),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, t)
    }, RhythmGameController.FQe = (t, e) => {
        "RhythmShipPauseView" !== t && "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || _a.PauseGame()
    }, RhythmGameController.$Ge = (t, e) => {
        "RhythmShipPauseView" !== t && "GuideTutorialView" !== t && "GuideTutorialPopView" !== t || _a.ResumeGame()
    }, RhythmGameController.RhythmGameTimerSystem = void 0, RhythmGameController.PVC = 0;
//# sourceMappingURL=RhythmGameController.js.map
