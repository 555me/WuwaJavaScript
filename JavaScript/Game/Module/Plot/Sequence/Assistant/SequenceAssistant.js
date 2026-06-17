"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceAssistant = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BlackScreenFadeController_1 = require("../../../BlackScreen/BlackScreenFadeController"),
    LevelLoadingController_1 = require("../../../LevelLoading/LevelLoadingController"),
    LoginDefine_1 = require("../../../Login/Data/LoginDefine"),
    FlowController_1 = require("../../Flow/FlowController"),
    SequenceController_1 = require("../SequenceController"),
    SequenceDefine_1 = require("../SequenceDefine"),
    SeqBaseAssistant_1 = require("./SeqBaseAssistant"),
    CONSTRAIN = new UE.FName("bConstrainAspectRatio"),
    MAX_FRAME = 99999999;
class SubSeqInfo {
    constructor() {
        this.havePlayerArray = new Array, this.endFrameArray = new Array
    }
}
class SequenceAssistant extends SeqBaseAssistant_1.SeqBaseAssistant {
    constructor() {
        super(...arguments), this.Cio = ResourceSystem_1.ResourceSystem.InvalidId, this.gio = void 0, this
            .fio = !1, this.vio = void 0, this.nNp = 0, this.qua = new Set, this.hzl = new Map, this.v80 =
            void 0, this.y80 = void 0, this.S80 = !1, this.M80 = !1, this.Cev = void 0, this.E80 = () => {
                var e, t = this.v80,
                    i = this.Model.CurLevelSeqActor?.SequencePlayer;
                void 0 !== t && 3 === this.Model.State && i && (e = i.GetCurrentTime()
                    .Time.FrameNumber.Value, this.S80 || (e < t ? this.I80() : (Log_1.Log.CheckDebug() &&
                        Log_1.Log.Debug("Plot", 26, "SequenceAssistant:Sequence加速到达目标", ["curFrame", e],
                            ["targetFrame", t]), this.T80(), i.Play())))
            }, this.R80 = () => {
                this.S80 && !this.Model.IsPaused && this.L80()
            }
    }
    Load(t) {
        StringUtils_1.StringUtils.IsEmpty(this.Model.Config?.Path) ? (ControllerHolder_1.ControllerHolder
            .FlowController.LogError("剧情SequenceDA路径为空，检查配置"), t(!1)) : (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Plot", 38, "[剧情加载等待] SequenceDA-开始"), this.Cio = ModelManager_1.ModelManager
            .PreloadModelNew.PlotAssetManager.GetAsset(this.Model.Config.Path, UE.BP_SequenceData_C, e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "[剧情加载等待] SequenceDA-结束"), this
                    .Cio = ResourceSystem_1.ResourceSystem.InvalidId, ObjectUtils_1.ObjectUtils.IsValid(
                        e) ? (this.Model.SequenceData = e, this.Cio = ResourceSystem_1.ResourceSystem
                        .InvalidId, t(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 38,
                        "DA加载失败"), t(!1))
            }))
    }
    PreAllPlay() {
        void 0 === this.Model.EndLeastTime && (this.Model.EndLeastTime = ModelManager_1.ModelManager.PlotModel
                .PlotGlobalConfig.SequenceEndLeastTime, this.Model.EndLeastTime < TimerSystem_1.MIN_TIME *
                TimeUtil_1.TimeUtil.Millisecond) && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
                "配置的最后一句话淡出时间不能小于最小时间", ["CurTime", this.Model.EndLeastTime], ["MinTime", TimerSystem_1
                    .MIN_TIME * TimeUtil_1.TimeUtil.Millisecond
                ]), this.Model.EndLeastTime = SequenceDefine_1.DEFAULT_LAST_SUBTITLE_TIME), this.Model
            .DurationOffset = 0, this.Mio(), this.Model.UseRuntimeData ? (Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Plot", 26, "运行时获取FadeEnd数据"), this.Eio()) : this.Sio(), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("Plot", 26, "处理FadeEnd数据完成", ["FadeEnd", this.Model.IsFadeEnd]), this.Model.SequenceData
            .SaveFinalTransform ? (this.Model.UseRuntimeData ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Plot", 26, "运行时处理SequenceData最终位置"), this.yio()) : this.Iio(), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Plot", 26, "处理SequenceData数据完成", ["FinalPosNum", this.Model.CurFinalPos
                    .length])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "不使用最终位置"), 0 === this
            .Model.Type && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "过场生成SubSeuqenceMap"), this
            .lzl()), this.nNp = 0;
        var e = ModelManager_1.ModelManager.SequenceModel.GetCurrentSequence(),
            e = (this.egl(e) ? ModelManager_1.ModelManager.PlotModel.LastPlotAspect = 2.38 : ModelManager_1
                .ModelManager.PlotModel.LastPlotAspect = 1.77, GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation));
        e && BlackScreenFadeController_1.BlackScreenFadeController.ChangeAspect(ModelManager_1.ModelManager
            .PlotModel.LastPlotAspect) && (e = CommonParamById_1.configCommonParamById.GetIntConfig(
            "BlackScreenFadeLerpFullTime") ?? 3, this.nNp = e)
    }
    PreEachPlay() {
        var e = this.Model.GetCurrentSequence();
        ObjectUtils_1.ObjectUtils.IsValid(e) ? (this.fio = !0, this.gR1(), this.Tio(), this.Lio(), this.Dio(),
                this.Model.UseRuntimeData ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                    "运行时处理SequenceData帧信息"), this.Rio()) : this.Uio(), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Plot", 26, "处理SequenceData数据完成", ["SubtitleStartNum", this.Model.CurSubtitleStartFrames
                    .length
                ], ["SubtitleEndNum", this.Model.CurSubtitleEndFrames.length], ["ShotStartNum", this.Model
                    .CurShotStartFrames.length
                ], ["ShotEndNum", this.Model.CurShotEndFrames.length])) : ControllerHolder_1.ControllerHolder
            .FlowController.LogError("剧情Sequence失效", ["index", this.Model.SubSeqIndex])
    }
    Play(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "开始播放剧情Sequence：", ["Name", this.Model
            .CurLevelSeqActor.GetSequence()
            .GetName()
        ]);
        var t = this.nNp;
        (this.nNp = 0) < t ? LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "PlaySequence",
        () => {
                this.lwr(e)
            }, t) : (LevelLoadingController_1.LevelLoadingController.CloseLoading(0, "PlaySequence", void 0,
            0), this.lwr(e))
    }
    lwr(e) {
        this.Model.NeedsQueueLatentAction = !0;
        var t = new Set([...this.Model.CurSubtitleStartFrames, ...this.Model.CurSubtitleEndFrames, ...this.Model
            .QteKeyFrames
        ]);
        const i = UE.NewArray(UE.BuiltinInt);
        t.forEach(e => {
                i.Add(e)
            }), this.Model.CurLevelSeqActor.SequencePlayer.SetKeyFrames(i), this.Model.TwiceAnimFlag ? (UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "Animation.ForbiddenEvaluateTwice 0"), this.Model.CurLevelSeqActor.SequencePlayer.Play(), UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "Animation.ForbiddenEvaluateTwice 1")) : this.Model.CurLevelSeqActor.SequencePlayer.Play(),
            SequenceController_1.SequenceController.TriggerCutChange(), this.Model.TalkNpcList = this.Model
            .CurLevelSeqActor?.GetBindingByTag(SequenceDefine_1.TALK_NPC_TAG, !0), this.Model
            .NeedsQueueLatentAction = !1, this.Model.RunLatentActions(), this.Model.IsPaused = !1, this.vio = e,
            this.Model.CurLevelSeqActor.SequencePlayer.OnStop.Add(e)
    }
    EachStop() {
        SequenceController_1.SequenceController.FlushDialogueState(), this.T80(), this.fio = !1, this.Model
            .CurLevelSeqActor.SequencePlayer.OnStop.Clear(), this.vio = void 0, this.Model.CurLevelSeqActor
            .SequencePlayer.ClearKeyFrames(), this.Model.CurLevelSeqActor.ResetBindings(), ActorSystem_1
            .ActorSystem.Put("SequenceAssistant.EachStop", this.Model.CurLevelSeqActor), this.Model
            .CurLevelSeqActor = void 0, this.Model.TalkNpcList = void 0, this.Model.DurationOffset += (this
                .Model.CurEndFrame - this.Model.CurStartFrame) / this.Model.CurFrameRate, this.Aio()
    }
    AllStop() {}
    End() {
        this.Cio !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.Cio), this.Cio = ResourceSystem_1.ResourceSystem.InvalidId), this.fio && (
                this.T80(), this.Model.CurLevelSeqActor.SequencePlayer.OnStop.Clear(), this.Model
                .CurLevelSeqActor.SequencePlayer.GoToEndAndStop(0), this.Model.CurLevelSeqActor.ResetBindings(),
                ActorSystem_1.ActorSystem.Put("SequenceAssistant.End", this.Model.CurLevelSeqActor), this.Model
                .CurLevelSeqActor = void 0), this.gio && this.gio.Remove(), this.Model.RelativeTransform =
            void 0, this.Model.DurationOffset = 0, this.fio = !1, this.Aio(), this.qua.clear(), this.hzl.clear()
    }
    gR1() {
        var t = UE.NewArray(UE.BuiltinName),
            e = this.Model.GetCurrentSequence();
        switch (ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(9)) {
            case LoginDefine_1.ELoginSex.Boy:
                t.Add(SequenceDefine_1.MALE_TAG);
                break;
            case LoginDefine_1.ELoginSex.Girl:
                t.Add(SequenceDefine_1.FEMALE_TAG);
                break;
            default:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 45, "Reattach获取不到性别")
        }
        t.Add(SequenceDefine_1.HERO_TAG), UE.KuroSequenceRuntimeFunctionLibrary.SearchAttachAndReattach(e, t,
                SequenceDefine_1.FREEATTACH_TAG), UE.KuroSequenceRuntimeFunctionLibrary
            .ResetMovieSceneCompiledData(e);
        var i = e.MovieScene.MasterTracks,
            r = i?.Num() || 0;
        for (let e = 0; e < r; e++) {
            var s = i.Get(e);
            if (s instanceof UE.MovieSceneSubTrack) {
                var o = s.Sections,
                    a = o?.Num() || 0;
                for (let e = 0; e < a; e++) {
                    var n = o.Get(e);
                    n instanceof UE.MovieSceneSubSection && (UE.KuroSequenceRuntimeFunctionLibrary
                        .SearchAttachAndReattach(n.SubSequence, t, SequenceDefine_1.FREEATTACH_TAG), UE
                        .KuroSequenceRuntimeFunctionLibrary.ResetMovieSceneCompiledData(n.SubSequence))
                }
            }
        }
    }
    Tio() {
        var e = this.Model.GetCurrentSequence(),
            t = ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(9);
        switch (GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .FlowAdaptation) && !this.Model.EnablingUiBlend ? UE.KuroSequenceRuntimeFunctionLibrary
            .MuteTrackByName(e, CONSTRAIN, !1) : UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByName(e,
                CONSTRAIN, !0), t) {
            case LoginDefine_1.ELoginSex.Boy:
                UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.MALE_TAG, !1), UE
                    .KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.FEMALE_TAG, !0);
                break;
            case LoginDefine_1.ELoginSex.Girl:
                UE.KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.FEMALE_TAG, !1), UE
                    .KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.MALE_TAG, !0);
                break;
            default:
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情Seq播放时无法获取性别"), UE
                    .KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.FEMALE_TAG, !0), UE
                    .KuroSequenceRuntimeFunctionLibrary.MuteTrackByTag(e, SequenceDefine_1.MALE_TAG, !0)
        }
        UE.KuroSequenceRuntimeFunctionLibrary.ResetMovieSceneCompiledData(e);
        var i = e.MovieScene.MasterTracks,
            r = i?.Num() || 0;
        for (let e = 0; e < r; e++) {
            var s = i.Get(e);
            if (s instanceof UE.MovieSceneSubTrack) {
                var o = s.Sections,
                    a = o?.Num() || 0;
                for (let e = 0; e < a; e++) {
                    var n = o.Get(e);
                    n instanceof UE.MovieSceneSubSection && UE.KuroSequenceRuntimeFunctionLibrary
                        .ResetMovieSceneCompiledData(n.SubSequence)
                }
            }
        }
    }
    Lio() {
        var e = this.Model.GetCurrentSequence(),
            t = ActorSystem_1.ActorSystem.Spawn(UE.LevelSequenceActor.StaticClass(), new UE.TransformDouble,
                void 0),
            i = new UE.MovieSceneSequencePlaybackSettings,
            i = (i.PlayRate = this.Model.PlayRate, i.bDisableCameraCuts = !this.Model.IsViewTargetControl, t
                .PlaybackSettings = i, t.SetSequence(e), this.Model.CurLevelSeqActor = t, this.Model
                .CurLevelSeqActor.SequencePlayer),
            e = (this.Model.CurStartFrame = i.GetStartTime()
                .Time.FrameNumber.Value, this.Model.CurEndFrame = i.GetEndTime()
                .Time.FrameNumber.Value, i.GetFrameRate());
        this.Model.CurFrameRate = e.Numerator / e.Denominator, 0 !== this.Model.CurStartFrame && Log_1.Log
            .CheckWarn() && Log_1.Log.Warn("Plot", 17, "剧情Seq开始帧不规范，编号不是0")
    }
    Mio() {
        let t = void 0;
        if (!this.Model.SequenceData.是否固定起始点) {
            let e = void 0;
            if (this.Model.SequenceData.IsTransformOverride) {
                var i = UE.KismetMathLibrary.Conv_TransformToTransformDouble(this.Model.SequenceData
                    .OverrideTransform);
                e = i
            } else if (!StringUtils_1.StringUtils.IsEmpty(this.Model.SequenceData.绑定起始点标签)) switch (this.Model
                    .SequenceData.绑定起始点标签) {
                    case "Player":
                        e = Global_1.Global.BaseCharacter?.D_GetTransform();
                        break;
                    case "SequenceCamera":
                        e = CameraController_1.CameraController.MainModel.SequenceCamera.GetComponent(9)
                            .CineCamera.D_GetTransform();
                        break;
                    default:
                        for (var [r, s] of this.Model.BindingEntityMap)
                            if (s.Valid && r.toString() === this.Model.SequenceData.绑定起始点标签) {
                                e = s.Entity.GetComponent(1)
                                    .ActorTransform;
                                break
                            }
                }!e || e.GetLocation()
                .IsZero() ? ControllerHolder_1.ControllerHolder.FlowController.LogError("需要绑定起始点的Sequence读不到坐标",
                    ["UseTransform", this.Model.SequenceData.IsTransformOverride], ["UseTag", this.Model
                        .SequenceData.绑定起始点标签
                    ]) : t = e
        }
        i = this.Model.GetCurrentSequence();
        let e = new UE.VectorDouble(0);
        var o = (0, puerts_1.$ref)(e);
        if (i.D_GetCenterOffset(o)) e = (0, puerts_1.$unref)(o);
        else {
            if (!t) return;
            e.Set(0, 0, 0)
        }
        this.Model.RelativeTransform = Transform_1.Transform.Create(Quat_1.Quat.IdentityProxy, Vector_1.Vector
                .ZeroVectorProxy, Vector_1.Vector.OneVectorProxy), t ? (t.AddToTranslation(e), this.Model
                .RelativeTransform.FromUeTransform(t)) : this.Model.RelativeTransform.SetLocation(e), this.Model
            .RelativeTransform.SetScale3D(Vector_1.Vector.OneVectorProxy)
    }
    Dio() {
        this.Model.CurLevelSeqActor.bOverrideInstanceData = !0;
        var e = this.Model.CurLevelSeqActor.DefaultInstanceData;
        this.Model.RelativeTransform && (e.TransformOrigin = this.Model.RelativeTransform.ToUeTransformOld()),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "剧情Sequence起始点被改变", ["x", e.TransformOrigin
                .GetTranslation()
                .X
            ], ["y", e.TransformOrigin.GetTranslation()
                .Y
            ], ["z", e.TransformOrigin.GetTranslation()
                .Z
            ])
    }
    Aio() {
        this.Model.CurSubtitleStartFrames.length = 0, this.Model.CurSubtitleEndFrames.length = 0, this.Model
            .CurShotStartFrames.length = 0, this.Model.CurShotEndFrames.length = 0, this.Model.CurStartFrame =
            void 0, this.Model.CurEndFrame = void 0
    }
    Uio() {
        var e = this.Model.GetCurrentKeyFramesInfo(),
            t = e.SubtitleStartFrames,
            i = t.Num();
        for (let e = 0; e < i; e++) this.Model.CurSubtitleStartFrames.push(t.Get(e));
        var r = e.SubtitleEndFrames,
            s = r.Num();
        for (let e = 0; e < s; e++) this.Model.CurSubtitleEndFrames.push(r.Get(e));
        var o = e.ShotStartFrames,
            a = o.Num();
        for (let e = 0; e < a; e++) this.Model.CurShotStartFrames.push(o.Get(e));
        var n = e.ShotEndFrames,
            h = n.Num();
        for (let e = 0; e < h; e++) this.Model.CurShotEndFrames.push(n.Get(e))
    }
    Eio() {
        this.Model.IsFadeEnd.length = 0;
        var i = this.Model.SequenceData;
        for (let t = 0; t < i.剧情资源.Num(); t++) {
            var a = i.剧情资源.Get(t),
                n = UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackEnd(a) - 1;
            let e = 0;
            e = this.GetFadeAmountAt(a, n);
            a = UE.KuroSequenceRuntimeFunctionLibrary.FindMasterTracksByType(a, UE.MovieSceneCinematicShotTrack
                .StaticClass()), a = a && 0 < a.Num() ? a.Get(0) : void 0;
            if (ObjectUtils_1.ObjectUtils.IsValid(a)) {
                var h = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(a);
                if (0 < h.Num()) {
                    let i = void 0,
                        r = 0,
                        s = 0,
                        o = 0;
                    for (let t = h.Num() - 1; 0 <= t; t--) {
                        var l = h.Get(t);
                        let e = UE.KuroSequenceRuntimeFunctionLibrary.GetEndFrame(l);
                        (e = e > n ? n : e) > r && (i = l, o = i.Parameters.StartFrameOffset.Value, s = UE
                            .KuroSequenceRuntimeFunctionLibrary.GetStartFrame(i), r = e)
                    }
                    var _, a = i?.GetSequence();
                    ObjectUtils_1.ObjectUtils.IsValid(a) && (_ = UE.KuroSequenceRuntimeFunctionLibrary
                        .GetPlaybackStart(a), _ = n - s + o + _, 0 <= (a = this.GetFadeAmountAt(a, _))) && (
                        e = a)
                }
            }
            this.Model.IsFadeEnd.push(.9 < e)
        }
    }
    GetFadeAmountAt(e, t) {
        var i = UE.KuroSequenceRuntimeFunctionLibrary.FindMasterTracksByType(e, UE.MovieSceneFadeTrack
            .StaticClass());
        if (!i || i.Num() <= 0) return -1;
        var r = [];
        for (let e = 0; e < i.Num(); e++) {
            var s = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(i.Get(e));
            for (let e = 0; e < s.Num(); e++) r.push(s.Get(e))
        }
        if (0 === r.length) return -1;
        let o = 0;
        var a = new UE.FrameTime(new UE.FrameNumber(t), 0);
        for (const h of r) {
            var n = h;
            if (UE.KuroSequenceRuntimeFunctionLibrary.SectionContains(n, a)) {
                o = 0 !== n.FloatCurve.Times.Num() || n.FloatCurve.bHasDefaultValue ? UE
                    .KuroSequenceRuntimeFunctionLibrary.GetFadeAmountAt(n, a) : -1;
                break
            }
        }
        return o
    }
    Sio() {
        if (this.Model.SequenceData.GeneratedData)
            for (let e = 0; e < this.Model.SequenceData.GeneratedData.IsFadeEnd.Num(); e++) this.Model.IsFadeEnd
                .push(this.Model.SequenceData.GeneratedData.IsFadeEnd.Get(e));
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "使用了最终黑幕，却没有后处理")
    }
    Iio() {
        if (this.Model.SequenceData.GeneratedData) {
            var t = this.Model.SequenceData.GeneratedData.FinalPos,
                i = t.Num();
            for (let e = 0; e < i; e++) {
                var r = t.Get(e),
                    s = Rotator_1.Rotator.Create(r.Rotator()),
                    r = Vector_1.Vector.Create(r.GetLocation());
                0 !== this.Model.GetType() && 2 !== this.Model.GetType() || (s.Yaw += 90), this.Model
                    .AddFinalPos(Transform_1.Transform.Create(s.Quaternion(), r, Vector_1.Vector
                        .OneVectorProxy))
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 38, "使用了最终位置，但是没有后处理位置。")
    }
    JumpToNextSubtitleOrChildSeq() {
        this.w80(!1)
    }
    AccelerateToNextSubtitleOrChildSeq(e) {
        this.Cev = e, this.w80(!0)
    }
    ClearAccelerateCallback() {
        this.Cev = void 0
    }
    w80(e) {
        var t, i, r;
        this.Model.IsPaused ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "JumpSequence Cache"), this
            .Model.NeedJumpWhenResume = !0) : (this.Model.NeedJumpWhenResume = !1, i = (t = this.Model
                .CurLevelSeqActor.SequencePlayer)
            .GetCurrentTime()
            .Time.FrameNumber.Value, void 0 === (r = this.b80(i)) ? e && this.T80() : r === this.Model
            .CurEndFrame ? (this.T80(), this.P80(i, t)) : i < r && r < this.Model.CurEndFrame ? e ? this
            .A80(i, r, t) : (this.T80(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                "SequenceAssistant:Sequence跳至下一句", ["curFrame", i], ["targetFrame", r]), this.xio(r)) : e &&
            this.T80())
    }
    b80(e) {
        let t = MAX_FRAME;
        for (const o of this.Model.CurSubtitleStartFrames) {
            if (o === e) return;
            if (o > e) {
                t = o;
                break
            }
        }
        let i = MAX_FRAME;
        for (const a of this.Model.CurShotStartFrames)
            if (a > e) {
                i = a;
                break
            } let r = 0;
        var s = this.Model.GetType();
        return 0 === (r = 1 === s ? t : Math.min(t, i)) || r === MAX_FRAME || r >= this.Model.CurEndFrame ? this
            .Model.CurEndFrame : r
    }
    P80(e, t) {
        const i = this.Model.CurEndFrame;
        this.Model.WillFinish() ? (this.Model.CurEndFrame - e) / this.Model.CurFrameRate > this.Model
            .EndLeastTime && (LevelLoadingController_1.LevelLoadingController.OpenLoading(0, 3,
                    "SequenceJumpToEnd", void 0, this.Model.EndLeastTime), ControllerHolder_1.ControllerHolder
                .FlowController.EnableSkip(!1), this.gio = TimerSystem_1.TimerSystem.Delay(() => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence最后一句话淡出跳至结束", [
                        "curFrame", e
                    ], ["targetFrame", i]), this.gio = void 0, t.GoToEndAndStop(0)
                }, this.Model.EndLeastTime * TimeUtil_1.TimeUtil.InverseMillisecond)) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence跳至结束", ["curFrame", e], ["targetFrame", i]), t
                .OnStop.Clear(), t.GoToEndAndStop(0), this.vio && (SequenceController_1.SequenceController
                    .FlushDialogueState(), this.Model.TwiceAnimFlag = !0, this.vio(), this.Model
                    .TwiceAnimFlag = !1))
    }
    A80(e, t, i) {
        void 0 === this.y80 && (this.y80 = i.GetPlayRate()), this.v80 = t, this.S80 = !1, this.U80(i);
        var r = this.y80 * ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceAccelerateRate;
        i.SetPlayRate(r), i.PlayTo(this.D80(t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
            "SequenceAssistant:Sequence加速至下一句", ["curFrame", e], ["targetFrame", t], ["recoverPlayRate",
                this.y80
            ], ["acceleratePlayRate", r])
    }
    U80(e) {
        this.M80 || (this.M80 = !0, e.OnPause.Add(this.E80), e.OnPlay.Add(this.R80))
    }
    x80() {
        var e;
        this.M80 && ((e = this.Model.CurLevelSeqActor?.SequencePlayer)
            ?.OnPause.Remove(this.E80), e?.OnPlay.Remove(this.R80), this.M80 = !1)
    }
    T80() {
        var e = this.y80;
        this.v80 = void 0, this.y80 = void 0, this.S80 = !1, this.Cev?.(), this.Cev = void 0, this.x80(),
            void 0 !== e && this.Model.CurLevelSeqActor?.SequencePlayer?.SetPlayRate(e)
    }
    I80() {
        var e = this.y80;
        void 0 !== this.v80 && void 0 !== e && (this.S80 = !0, this.Model.CurLevelSeqActor?.SequencePlayer
            ?.SetPlayRate(e))
    }
    L80() {
        var e = this.v80,
            t = this.y80,
            i = this.Model.CurLevelSeqActor?.SequencePlayer;
        void 0 !== e && void 0 !== t && i && (e <= i.GetCurrentTime()
            .Time.FrameNumber.Value ? this.T80() : (this.S80 = !1, i.SetPlayRate(t * ModelManager_1
                .ModelManager.PlotModel.PlotGlobalConfig.EntitySequenceAccelerateRate), i.PlayTo(this
                .D80(e))))
    }
    xio(e, t = 0) {
        3 === this.Model.State && this.Model.CurLevelSeqActor.SequencePlayer.SetPlaybackPositionWithNoEval(this
            .D80(e, t))
    }
    D80(e, t = 0) {
        e = new UE.FrameNumber(e), e = new UE.FrameTime(e, 0);
        return new UE.MovieSceneSequencePlaybackParams(e, 0, "", 0, t)
    }
    PauseSequence(e) {
        3 !== this.Model.State ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情Sequence未开始播放") : (Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence Pause", ["reason", e]), this.Model
            .CurLevelSeqActor.SequencePlayer.IsPlaying() && (this.I80(), this.Model.CurLevelSeqActor
                .SequencePlayer.PauseOnNextFrame()), this.Model.IsPaused = !0, e && this.qua.add(e))
    }
    ResumeSequence(e) {
        3 !== this.Model.State ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情Sequence未开始播放") : (e &&
            this.qua.delete(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "Sequence Resume", [
                "reason", e
            ], ["reasonSet", this.qua], ["NeedJump", this.Model.NeedJumpWhenResume]), 0 < this.qua.size || (
                this.Model.CurLevelSeqActor.SequencePlayer.IsPaused() && this.Model.CurLevelSeqActor
                .SequencePlayer.Play(), this.Model.IsPaused = !1, this.Model.NeedJumpWhenResume ? this.w80(!
                    1) : this.L80()))
    }
    Rio() {
        var e = this.Model.SequenceData.剧情资源.Get(this.Model.SubSeqIndex),
            t = e.MovieScene.MasterTracks,
            i = t?.Num() || 0,
            r = e.MovieScene.TickResolution,
            s = e.MovieScene.DisplayRate,
            o = s.Denominator * r.Numerator / (s.Numerator * r.Denominator);
        for (let e = 0; e < i; e++) {
            var a = t.Get(e);
            if (!a.bIsEvalDisabled)
                if (a instanceof UE.MovieSceneDialogueTrack) {
                    var n = a.Sections,
                        h = n?.Num() || 0;
                    for (let e = 0; e < h; e++) {
                        var l = n.Get(e);
                        l instanceof UE.MovieSceneDialogueSection && (this.Model.CurSubtitleStartFrames.push(l
                            .GetStartFrame()
                            .Value.Value / o), this.Model.CurSubtitleEndFrames.push(l.GetEndFrame()
                            .Value.Value / o))
                    }
                } else if (a instanceof UE.MovieSceneDialogueStateTrack) {
                if (!a.bIsEvalDisabled) {
                    var _ = a.Sections,
                        c = _?.Num() || 0;
                    for (let e = 0; e < c; e++) {
                        var u = _.Get(e);
                        u instanceof UE.MovieSceneDialogueStateSection && 0 === u.SectionData.State && (this
                            .Model.CurSubtitleStartFrames.push(u.GetStartFrame()
                                .Value.Value / o), this.Model.CurSubtitleEndFrames.push(u.GetEndFrame()
                                .Value.Value / o))
                    }
                }
            } else if (a instanceof UE.MovieSceneSubTrack) {
                var v = a.Sections,
                    f = v?.Num() || 0;
                for (let e = 0; e < f; e++) {
                    var S = v.Get(e);
                    S instanceof UE.MovieSceneSubSection && (this.Model.CurShotStartFrames.push(S
                        .GetStartFrame()
                        .Value.Value / o), this.Model.CurShotEndFrames.push(S.GetEndFrame()
                        .Value.Value / o))
                }
            } else if (a instanceof UE.MovieSceneQteTrack) {
                var g = a.Sections,
                    d = g.Num();
                for (let e = 0; e < d; e++) {
                    var U = g.Get(e);
                    if (U)
                        if (U instanceof UE.MovieSceneQteSection) this.Model.QteKeyFrames.push(U.GetStartFrame()
                            .Value.Value / o);
                        else if (U instanceof UE.MovieSceneQteTriggerSection) {
                        var E = U.DataChannel.KeyTimes,
                            m = E.Num();
                        for (let e = 0; e < m; e++) {
                            var q = E.Get(e);
                            this.Model.QteKeyFrames.push(q.Value / o)
                        }
                    }
                }
            }
        }
        1 === this.Model.GetType() && (this.Model.CurShotStartFrames.length = 0, this.Model.CurShotEndFrames
                .length = 0, s = this.wio(e), this.Model.CurShotStartFrames.push(0), s?.forEach(e => {
                    this.Model.CurShotStartFrames.push(e)
                }), this.Model.CurShotStartFrames.pop(), s?.forEach(e => {
                    this.Model.CurShotEndFrames.push(e)
                })), this.Model.CurSubtitleStartFrames.sort((e, t) => e - t), this.Model.CurSubtitleEndFrames
            .sort((e, t) => e - t), this.Model.CurShotStartFrames.sort((e, t) => e - t), this.Model
            .CurShotEndFrames.sort((e, t) => e - t), this.Model.QteKeyFrames.sort((e, t) => e - t)
    }
    wio(e) {
        var i = new Array;
        if (ObjectUtils_1.ObjectUtils.IsValid(e)) {
            let t = void 0;
            const g = UE.KuroSequenceRuntimeFunctionLibrary.GetMasterTracks(e);
            for (let e = 0; e < g.Num(); e++) {
                var r = g.Get(e);
                if (r instanceof UE.MovieSceneSubTrack) {
                    t = r;
                    break
                }
            }
            if (t) {
                const d = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(t);
                for (let e = 0; e < d.Num(); e++) {
                    var s = d.Get(e),
                        o = s.GetSequence(),
                        a = s.GetStartFrame()
                        .Value.Value,
                        n = s.GetEndFrame()
                        .Value.Value,
                        h = s.Parameters.StartFrameOffset.Value,
                        l = UE.KuroSequenceRuntimeFunctionLibrary.GetSpawnables(o);
                    for (let e = 0; e < l.Num(); e++) {
                        var _ = l.Get(e),
                            c = UE.KuroSequenceRuntimeFunctionLibrary.GetObjectTemplate(_);
                        if (c) {
                            if (c.GetClass() === UE.CineCameraActor.StaticClass()) {
                                const g = UE.KuroSequenceRuntimeFunctionLibrary.GetTracks(_);
                                for (let e = 0; e < g.Num(); e++) {
                                    var u = g.Get(e);
                                    if (u.GetClass() === UE.MovieScene3DTransformTrack.StaticClass()) {
                                        const d = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(u);
                                        for (let e = 0; e < d.Num(); e++) {
                                            var v = d.Get(e)
                                                .GetEndFrame()
                                                .Value.Value - h + a - UE.KuroSequenceRuntimeFunctionLibrary
                                                .GetPlaybackStart(o);
                                            a < v && v <= n ? i.push(v) : n < v && i.push(n)
                                        }
                                        break
                                    }
                                }
                                break
                            }
                        } else {
                            let t = void 0;
                            var f = o.MovieScene.Spawnables;
                            for (let e = 0; e < f.Num(); e++) {
                                var S = f.Get(e);
                                if (S.Guid.ToString() === _.BindingID.ToString()) {
                                    t = S.Name;
                                    break
                                }
                            }
                            FlowController_1.FlowController.LogError("Seq内存在IsEditorOnly", ["Id", _.BindingID],
                                    ["Name", t]), Info_1.Info.IsBuildShipping || ControllerHolder_1
                                .ControllerHolder.ScrollingTipsController.ShowTipsByText(
                                    "当前Seq内存在IsEditorOnly组件")
                        }
                    }
                }
                return i.sort((e, t) => e - t), i
            }
        }
    }
    yio() {
        var i = this.Model.SequenceData;
        for (let t = 0; t < i.剧情资源.Num(); t++) {
            var r, s, o = i.剧情资源.Get(t);
            let e = void 0;
            (e = i.GeneratedData?.IsCustomizedFinalPos ? this.GetFinalPosition(o, SequenceDefine_1
                .FINAL_POS_TAG) : this.GetFinalPosition(o, FNameUtil_1.FNameUtil.IsNothing(i.GeneratedData
                ?.BlendOutTag) ? SequenceDefine_1.HERO_TAG : i.GeneratedData.BlendOutTag)) ? (r = Rotator_1
                .Rotator.Create(e.Rotator()), s = Vector_1.Vector.Create(e.GetLocation()), o = (0 !== i.类型 &&
                    2 !== i.类型 || (r.Yaw += 90), s.IsNearlyZero() && FlowController_1.FlowController.LogError(
                        "Seq最终位置提取到0点坐标", ["name", o.GetName()]), Transform_1.Transform.Create(r.Quaternion(),
                        s, Vector_1.Vector.OneVectorProxy)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot",
                    26, "提取到坐标点", ["index", t], ["result", o]), this.Model.AddFinalPos(o)) : (this.Model
                .CurFinalPos.push(void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26, "提取不到坐标点", [
                    "index", t
                ]))
        }
    }
    GetFinalPosition(t, i) {
        var r = new UE.FrameTime(new UE.FrameNumber(UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackStart(t)),
                0),
            s = new UE.FrameTime(new UE.FrameNumber(UE.KuroSequenceRuntimeFunctionLibrary.GetPlaybackEnd(t) -
                1), 0),
            e = Transform_1.Transform.Create();
        const o = this.GetSequenceLastTransform(t, i, r, s, e);
        if (o) return e.ToUeTransformOld();
        t = UE.KuroSequenceRuntimeFunctionLibrary.FindMasterTracksByType(t, UE.MovieSceneCinematicShotTrack
            .StaticClass()), t = 0 < t.Num() ? t.Get(0) : void 0;
        if (ObjectUtils_1.ObjectUtils.IsValid(t)) {
            var a = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(t),
                n = a.Num(),
                h = new Array;
            for (let e = 0; e < n; e++) {
                var l, _, c = a.Get(e);
                const t = c.GetSequence();
                ObjectUtils_1.ObjectUtils.IsValid(t) && t.FindBindingByTag(i)
                    .Guid.IsValid && (l = c.GetStartFrame()
                        .Value.Value, _ = c.GetEndFrame()
                        .Value.Value, l > s.FrameNumber.Value || _ <= r.FrameNumber.Value || h.push(c))
            }
            h.sort((e, t) => t.GetEndFrame()
                .Value.Value - e.GetEndFrame()
                .Value.Value);
            var u = new UE.FrameTime,
                v = new UE.FrameTime;
            for (const g of h) {
                const t = g.GetSequence();
                var f = UE.KuroSequenceRuntimeFunctionLibrary.GetStartFrame(g) < r.FrameNumber.Value ? r
                    .FrameNumber.Value - UE.KuroSequenceRuntimeFunctionLibrary.GetStartFrame(g) : 0,
                    f = g.Parameters.StartFrameOffset.Value + UE.KuroSequenceRuntimeFunctionLibrary
                    .GetPlaybackStart(t) + f,
                    S = UE.KuroSequenceRuntimeFunctionLibrary.GetEndFrame(g) - 1 > s.FrameNumber.Value ? s
                    .FrameNumber.Value - UE.KuroSequenceRuntimeFunctionLibrary.GetStartFrame(g) : UE
                    .KuroSequenceRuntimeFunctionLibrary.GetEndFrame(g) - UE.KuroSequenceRuntimeFunctionLibrary
                    .GetStartFrame(g) - 1,
                    S = g.Parameters.StartFrameOffset.Value + UE.KuroSequenceRuntimeFunctionLibrary
                    .GetPlaybackStart(t) + S;
                u.FrameNumber.Value = f, v.FrameNumber.Value = S;
                const o = this.GetSequenceLastTransform(t, i, u, v, e);
                if (o) return e.ToUeTransformOld()
            }
        }
    }
    GetSequenceLastTransform(t, e, i, r, s) {
        var o = t.FindBindingsByTag(e);
        let a = void 0;
        for (let e = 0; e < o.Num(); e++) {
            var n = o.Get(e);
            if ((a = UE.KuroSequenceRuntimeFunctionLibrary.FindBindingById(t, n.Guid))
                .BindingID.IsValid()) break;
            a = void 0
        }
        if (!a) return !1;
        e = UE.KuroSequenceRuntimeFunctionLibrary.FindTracksByType(a, UE.MovieScene3DTransformTrack
        .StaticClass());
        if (1 !== e.Num()) return !1;
        let h = void 0;
        var e = e.Get(0),
            l = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(e);
        for (let e = 0; e < l.Num(); e++) {
            var _ = l.Get(e);
            if (UE.KuroSequenceRuntimeFunctionLibrary.SectionContains(_, r)) {
                h = r;
                break
            }
            var c = _.GetEndFrame(),
                _ = _.GetStartFrame();
            2 === c.Type || c.Value.Value <= i.FrameNumber.Value || _.Value.Value > r.FrameNumber.Value || (h ?
                c.Value.Value - 1 > h.FrameNumber.Value && (h.FrameNumber.Value = c.Value.Value - 1) : h =
                new UE.FrameTime(new UE.FrameNumber(c.Value.Value - 1), 0))
        }
        return !!h && (e = UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransform(e, h), s.FromUeTransform(e),
            !0)
    }
    egl(e) {
        if (!e) return !1;
        e = UE.KuroSequenceRuntimeFunctionLibrary.FindMasterTracksByType(e, UE.MovieSceneCinematicShotTrack
            .StaticClass());
        const t = 0 < e?.Num() ? e?.Get(0) : void 0;
        if (!ObjectUtils_1.ObjectUtils.IsValid(t)) return !1;
        var i = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(t),
            r = i.Num(),
            s = new Array;
        for (let e = 0; e < r; e++) {
            var o = i.Get(e);
            s.push(o)
        }
        let a = void 0;
        for (const u of s) a = u.GetSequence();
        if (!a) return !1;
        e = this.tgl(a, SequenceDefine_1.CAMERA_TAG);
        if (!e) return !1;
        let n = !1;
        var h = e.Tracks;
        for (let e = 0; e < h.Num(); e++) {
            const t = h.Get(e);
            if (t instanceof UE.MovieSceneBoolTrack) {
                var l = t;
                if (l) {
                    n = !1;
                    for (let e = 0; e < l.Sections.Num(); e++) {
                        var _ = l.Sections.Get(e);
                        if (_) {
                            var c = _;
                            if (c)
                                if (c.BoolCurve?.bHasDefaultValue) n = c.BoolCurve?.DefaultValue;
                                else {
                                    n = !0;
                                    for (let e = 0; e < c.BoolCurve?.Values.Num(); e++)
                                        if (!c.BoolCurve?.Values.Get(e)) {
                                            n = !1;
                                            break
                                        }
                                }
                        }
                    }
                    break
                }
            }
        }
        return n
    }
    tgl(e, t) {
        var r = e.MovieScene.Spawnables,
            s = r.Num() ?? 0,
            o = this.igl(e, t);
        if (o && !(o.length <= 0)) {
            let i = void 0;
            for (let e = 0; e < s; e++)
                if (this.rgl(r.Get(e)
                        ?.Guid, o.at(0)
                        .ObjectGuid)) {
                    i = r.Get(e);
                    break
                } if (i) {
                var a = e.MovieScene.Possessables;
                let t = void 0;
                for (let e = 0; e < a.Num(); e++) {
                    var n = a.Get(e);
                    if (this.rgl(n.ParentGuid, i.Guid)) {
                        t = n;
                        break
                    }
                }
                if (t) return this.ogl(e, t.Guid)
            }
        }
    }
    ogl(e, t) {
        var i = e.MovieScene.ObjectBindings;
        let r = void 0;
        for (let e = 0; e < i.Num(); e++) {
            var s = i.Get(e);
            if (this.rgl(t, s.ObjectGuid)) {
                r = s;
                break
            }
        }
        return r
    }
    igl(t, e) {
        var e = t.MovieScene.BindingGroups.Get(e),
            i = [];
        if (e) {
            var r = e.IDs,
                s = r?.Num() || 0;
            for (let e = 0; e < s; e++) {
                var o = r.Get(e),
                    a = t.MovieScene.ObjectBindings,
                    n = a.Num();
                for (let e = 0; e < n; e++) {
                    var h = a.Get(e);
                    this.rgl(h.ObjectGuid, o.Guid) && i.push(h)
                }
            }
        }
        if (0 < i.length) return i
    }
    rgl(e, t) {
        return e.A === t.A && e.B === t.B && e.C === t.C && e.D === t.D
    }
    LoadNecessaryData(t) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "[剧情加载等待] SequenceDA-开始"), this.Cio =
            ResourceSystem_1.ResourceSystem.LoadAsync(this.Model.Config.Path, UE.BP_SequenceData_C, e => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "[剧情加载等待] SequenceDA-结束"), this.Cio =
                    ResourceSystem_1.ResourceSystem.InvalidId, ObjectUtils_1.ObjectUtils.IsValid(e) && (this
                        .Model.SequenceData = e, this.Cio = ResourceSystem_1.ResourceSystem.InvalidId, this
                        .Model.SubSeqLen = this.Model.SequenceData.剧情资源.Num(), this.Model.LastIndex = 0,
                        this.Model.SubSeqIndex = 0, this.Model.NextIndex = 0, this.Mio(), this.Model
                        .UseRuntimeData ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                            "运行时获取FadeEnd数据"), this.Eio()) : this.Sio(), Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Plot", 26, "处理FadeEnd数据完成", ["FadeEnd", this.Model.IsFadeEnd]), this.Model
                        .SequenceData.SaveFinalTransform ? (this.Model.UseRuntimeData ? (Log_1.Log
                            .CheckDebug() && Log_1.Log.Debug("Plot", 26, "运行时处理SequenceData最终位置"), this
                            .yio()) : this.Iio(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 26,
                            "处理SequenceData数据完成", ["FinalPosNum", this.Model.CurFinalPos.length])) : Log_1
                        .Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "不使用最终位置"), 0 === this.Model.Type
                        ) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "过场生成SubSeuqenceMap"),
                        this.lzl()), t?.()
            })
    }
    ReadNeedHidePlayer() {
        var e = ModelManager_1.ModelManager.SequenceModel.GetCurrentSequence();
        if (e) {
            var t = this.hzl.get(e);
            if (t) {
                var i = this.Model.CurLevelSeqActor?.SequencePlayer?.GetCurrentTime()
                    .Time.FrameNumber.Value;
                if (i)
                    for (let e = 0; e < t.endFrameArray.length; e++)
                        if (i < t.endFrameArray[e]) return !t.havePlayerArray[e]
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "不存在的subInfo")
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 45, "读取现在的Seq失败");
        return !1
    }
    lzl() {
        var t = this.Model.SequenceData;
        this.hzl.clear();
        for (let e = 0; e < t.剧情资源.Num(); e++) {
            var i = t.剧情资源.Get(e);
            this.czl(i)
        }
    }
    czl(t) {
        var i = t.MovieScene.MasterTracks,
            r = i?.Num() || 0;
        for (let e = 0; e < r; e++) {
            var s = i.Get(e);
            if (s instanceof UE.MovieSceneSubTrack) {
                var o = s.Sections,
                    a = o?.Num() || 0,
                    n = new SubSeqInfo;
                for (let e = 0; e < a; e++) {
                    var h, l = o.Get(e);
                    l instanceof UE.MovieSceneSubSection && l && (l.SubSequence ? (h = !!l.SubSequence
                        .FindBindingByTag(SequenceDefine_1.HERO_TAG)
                        .Guid.IsValid(), n.havePlayerArray.push(h), n.endFrameArray.push(l.GetEndFrame()
                            .Value.Value)) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                        "失效的SubSequence", ["name", l.GetName()]))
                }
                this.hzl.set(t, n)
            }
        }
    }
}
exports.SequenceAssistant = SequenceAssistant;
//# sourceMappingURL=SequenceAssistant.js.map
