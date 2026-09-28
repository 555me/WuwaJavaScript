"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceModel = exports.SequencePlayOptions = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Queue_1 = require("../../../../Core/Container/Queue");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FlowLaunchResCheckHardCodingList_1 = require("../Flow/FlowLaunchResCheckHardCodingList");
FlowSequence_1 = require("../Flow/FlowSequence");
SequenceDefine_1 = require("./SequenceDefine");
class SequencePlayOptions
{
    constructor(t, i, e, s, h)
    {
        this.CameraMode = t;
        this.IsSubtitleUiUse = e;
        this.IsWaitRenderData = s;
        this.PlayRate = h;
        this.IsControlEntity = !1;
        this.HandlePlayer = !1;
        this.UseSequenceCamera = !1;
        this.FollowSequencePlayer = !1;
        this.IsControlEntity = !0 === i?.IsEnabled;
        this.HandlePlayer = !0 === i?.HandlePlayer;
        this.UseSequenceCamera = !0 === i?.UseSequenceCamera;
        this.FollowSequencePlayer = !0 === i?.FollowSequencePlayer
    }
    get IsViewTargetControl()
    {
        return !this.IsControlEntity || this.UseSequenceCamera
    }
    get DoNotHandlePlayerForControlEntityMode()
    {
        return this.IsControlEntity && !this.HandlePlayer
    }
}
exports.SequencePlayOptions = SequencePlayOptions;
class SequenceModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.State = 0;
        this.IsPaused = !1;
        this.Config = void 0;
        this.SequenceData = void 0;
        this.MainSeqCharacterMesh = void 0;
        this.TalkNpcList = void 0;
        this.BindingActorMap = new Map;
        this.BindingEntityMap = new Map;
        this.ControlEntityMap = new Map;
        this.FrameEvents = new Map;
        this.ActionQueue = new Queue_1.Queue;
        this.FrameEventsMap = new Map;
        this.PlayOptions = void 0;
        this.ForceStreamHandle = void 0;
        this.PreviousMotionBlur = 0;
        this.SubSeqLen = 0;
        this.SubSeqIndex = FlowSequence_1.INVALID_INDEX;
        this.SeqMainCharacter = void 0;
        this.BlendInCharacter = void 0;
        this.BlendInCharacters = new Array;
        this.BlendOutCharacter = void 0;
        this.BlendOutCharacters = new Array;
        this.NeedsQueueLatentAction = !1;
        this.LatentActions = [];
        this.LastIndex = FlowSequence_1.INVALID_INDEX;
        this.NextIndex = FlowSequence_1.INVALID_INDEX;
        this.HidePlayerEntityHandle = void 0;
        this.FinishCallback = void 0;
        this.Type = void 0;
        this.RelativeTransform = void 0;
        this.CurFinalPos = [];
        this.IsFadeEnd = [];
        this.CurLanguageAudio = 0;
        this.DurationOffset = 0;
        this.CurLevelSeqActor = void 0;
        this.CurSubtitleStartFrames = [];
        this.CurSubtitleEndFrames = [];
        this.CurShotStartFrames = [];
        this.CurShotEndFrames = [];
        this.CurStartFrame = 0;
        this.CurEndFrame = 0;
        this.CurFrameRate = 0;
        this.SelectedOption = 0;
        this.CurSubtitle = new SequenceDefine_1.PlotSubtitleConfig;
        this.NeedJumpWhenResume = !1;
        this.QteKeyFrames = [];
        this.PauseFrame = void 0;
        this.IsSubtitleConfigInit = !1;
        this.DefaultGuardTime = 0;
        this.DefaultAudioDelay = 0;
        this.DefaultAudioTransitionDuration = 0;
        this.EndLeastTime = void 0;
        this.UseRuntimeData = !0;
        this.IsSeamless = !1;
        this.MuteQteList = new Set;
        this.IsMuteAllQte = !1;
        this.HidePos = new UE.VectorDouble(0, 0, -999999);
        this.DisableMotionBlurFrame = 0;
        this.BeginSwitchFrame = 0;
        this.TwiceAnimFlag = !1;
        this.AdditionSeqDirector = void 0;
        this.NpcGroupPerform = new Array;
        this.NpcRelationMap = new Map;
        this.NeedHideNpcSet = new Set;
        this.PlotBindingVehicle = void 0;
        this.NeedWaitSwitchSubLevelComplete = !1;
        this.EnablingUiBlend = !1;
        this.IsConstrainAspectActive = !1;
        this.IsStartTransformBlending = !1;
        this.StartTransformBlendElapsed = 0;
        this.StartTransformBlendDuration = 0;
        this.StartTransformBlendCallback = void 0;
        this.SkipUiWaiting = !1
    }
    get IsViewTargetControl()
    {
        return !0 === this.PlayOptions?.IsViewTargetControl
    }
    get IsSubtitleUiUse()
    {
        return !0 === this.PlayOptions?.IsSubtitleUiUse
    }
    get IsWaitRenderData()
    {
        return !0 === this.PlayOptions?.IsWaitRenderData
    }
    get IsControlEntity()
    {
        return !0 === this.PlayOptions?.IsControlEntity
    }
    get PlayRate()
    {
        return this.PlayOptions?.PlayRate ?? 1
    }
    get DoNotHandlePlayerForControlEntityMode()
    {
        return !0 === this.PlayOptions?.DoNotHandlePlayerForControlEntityMode
    }
    Reset()
    {
        this.IsPaused = void 0;
        this.Config = void 0;
        this.SequenceData = void 0;
        this.BindingActorMap.clear();
        this.BindingEntityMap.clear();
        this.ControlEntityMap.clear();
        this.FrameEvents.clear();
        this.ActionQueue.Clear();
        this.FrameEventsMap.clear();
        this.PlayOptions = void 0;
        this.PreviousMotionBlur = void 0;
        this.SubSeqLen = void 0;
        this.SubSeqIndex = FlowSequence_1.INVALID_INDEX;
        this.SeqMainCharacter = void 0;
        this.NeedsQueueLatentAction = void 0;
        this.CurLevelSeqActor = void 0;
        this.LatentActions.length = 0;
        this.LastIndex = FlowSequence_1.INVALID_INDEX;
        this.NextIndex = FlowSequence_1.INVALID_INDEX;
        this.HidePlayerEntityHandle = void 0;
        this.CurSubtitleStartFrames.length = 0;
        this.CurSubtitleEndFrames.length = 0;
        this.CurShotStartFrames.length = 0;
        this.CurShotEndFrames.length = 0;
        this.CurFinalPos.length = 0;
        this.IsFadeEnd.length = 0;
        this.CurStartFrame = void 0;
        this.CurEndFrame = void 0;
        this.CurFrameRate = void 0;
        this.SelectedOption = void 0;
        this.CurSubtitle.Clear();
        this.Type = void 0;
        this.RelativeTransform = void 0;
        this.CurLanguageAudio = 0;
        this.NeedJumpWhenResume = !1;
        this.AdditionSeqDirector = void 0;
        this.BlendInCharacters = new Array;
        this.BlendOutCharacters = new Array;
        this.NpcGroupPerform.length = 0;
        this.NpcRelationMap.clear();
        this.NeedHideNpcSet.clear();
        this.QteKeyFrames.length = 0;
        this.PlotBindingVehicle = void 0;
        this.NeedWaitSwitchSubLevelComplete = !1;
        this.IsConstrainAspectActive = !1;
        this.SkipUiWaiting = !1;
        this.IsStartTransformBlending = !1;
        this.StartTransformBlendElapsed = 0;
        this.StartTransformBlendDuration = 0;
        this.StartTransformBlendCallback = void 0;
        this.PauseFrame = void 0;
        this.ForceStreamHandle && (this.ForceStreamHandle.Cancel(); this.ForceStreamHandle = void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 39, "清理引用数据-SequenceModel")
    }
    GetCurrentSequence()
    {
        return this.SubSeqIndex !== FlowSequence_1.INVALID_INDEX && this.SubSeqIndex < this.SubSeqLen ? this.SequenceData?.剧情资源.Get(this.SubSeqIndex) : void 0
    }
    GetCurrentKeyFramesInfo()
    {
        return this.SequenceData?.GeneratedData?.KeyFrames.IsValidIndex(this.SubSeqIndex) ? this.SequenceData.GeneratedData.KeyFrames.Get(this.SubSeqIndex) : void 0
    }
    IsFinish()
    {
        return this.SubSeqIndex === FlowSequence_1.FINISH_INDEX
    }
    WillFinish()
    {
        return this.NextIndex === FlowSequence_1.FINISH_INDEX
    }
    QueueLatentAction(t)
    {
        this.LatentActions.push(t)
    }
    RunLatentActions()
    {
        for (const t of this.LatentActions) t();
        this.LatentActions.length = 0
    }
    GetLastFadeEnd()
    {
        return 0 <= this.LastIndex && this.IsFadeEnd.length > this.LastIndex && this.IsFadeEnd[this.LastIndex]
    }
    GetLastTransform()
    {
        return 0 <= this.LastIndex && this.CurFinalPos.length > this.LastIndex ? this.CurFinalPos[this.LastIndex] : void 0
    }
    GetFrameEvents(t)
    {
        return this.FrameEvents.get(t)
    }
    GetType()
    {
        return this.Type || this.UseRuntimeData || (this.Type = this.SequenceData.类型);
        this.Type
    }
    HasSubtitle()
    {
        return 0 !== this.CurSubtitleStartFrames.length && 0 !== this.CurSubtitleEndFrames.length
    }
    get IsEnding()
    {
        return 5 === this.State
    }
    get IsPlaying()
    {
        return 0 !== this.State
    }
    get HasBindingEntity()
    {
        for (const t of (0, ObjectUtils_1.ueArrayToArray)(this.SequenceData.绑定角色标签))
            if (!t.op_Equality(SequenceDefine_1.HERO_TAG) && !t.toString().includes("Perform_NPC") && !FNameUtil_1.FNameUtil.IsEmpty(t)) return !0;
        return !1
    }
    get ShouldDelayToNextFrame()
    {
        var t = ControllerHolder_1.ControllerHolder.FlowController.GetFlowName();
        return !(t && FlowLaunchResCheckHardCodingList_1.FlowLaunchResCheckHardCodingList.TempDisableNextFrameDelay.has(t) || !this.HasBindingEntity)
    }
    AddFinalPos(t)
    {
        var i;
        t || this.CurFinalPos.push(t);
        this.RelativeTransform ? (i = Transform_1.Transform.Create(), t.ComposeTransforms(this.RelativeTransform, i); this.CurFinalPos.push(i)) : this.CurFinalPos.push(t)
    }
    GetPlayerBpClass()
    {
        var t = 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? this.SequenceData.GeneratedData?.MalePlayerBP : this.SequenceData.GeneratedData?.FemalePlayerBP;
        return t ? t.ToAssetPathName() : (ControllerHolder_1.ControllerHolder.FlowController.LogError("GeneratedDA不存在，联系演出刷DA"); 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? SequenceDefine_1.MALE_DEFAULT : SequenceDefine_1.FEMALE_DEFAULT)
    }
    GetCurrentPlayPosition()
    {
        if (3 !== this.State) return 0;
        let t = 0;
        var i = this.CurLevelSeqActor?.SequencePlayer?.GetCurrentTime().Time.FrameNumber.Value;
        return void 0 !== i && (t += (i - this.CurStartFrame) / this.CurFrameRate), t += this.DurationOffset
    }
    GetCurKeyFrames()
    {
        var t;
        return this.SequenceData?.GeneratedData?.KeyFrames && this.SequenceData.GeneratedData.KeyFrames.IsValidIndex(this.SubSeqIndex) ? (t = this.SequenceData.GeneratedData.KeyFrames.Get(this.SubSeqIndex), (0, ObjectUtils_1.ueArrayToArray)(t.KeyFrames)) : []
    }
}
exports.SequenceModel = SequenceModel;
//# sourceMappingURL=SequenceModel.js.map
