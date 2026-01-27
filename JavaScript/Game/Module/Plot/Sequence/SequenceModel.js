"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Queue_1 = require("../../../../Core/Container/Queue"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    DataTableUtil_1 = require("../../../../Core/Utils/DataTableUtil"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoginDefine_1 = require("../../Login/Data/LoginDefine"),
    FlowSequence_1 = require("../Flow/FlowSequence"),
    SequenceDefine_1 = require("./SequenceDefine");
class SequenceModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.State = 0, this.IsPaused = !1, this.Config = void 0, this.SequenceData = void 0, this.MainSeqCharacterMesh = void 0, this.TalkNpcList = void 0, this.BindingActorMap = new Map, this.BindingEntityMap = new Map, this.ControlEntityMap = new Map, this.FrameEvents = new Map, this.ActionQueue = new Queue_1.Queue, this.FrameEventsMap = new Map, this.IsViewTargetControl = !1, this.IsSubtitleUiUse = !1, this.IsWaitRenderData = !1, this.PreviousMotionBlur = 0, this.SubSeqLen = 0, this.SubSeqIndex = FlowSequence_1.INVALID_INDEX, this.PlayRate = 1, this.SeqMainCharacter = void 0, this.BlendInCharacter = void 0, this.BlendInCharacters = new Array, this.BlendOutCharacter = void 0, this.BlendOutCharacters = new Array, this.NeedsQueueLatentAction = !1, this.LatentActions = [], this.LastIndex = FlowSequence_1.INVALID_INDEX, this.NextIndex = FlowSequence_1.INVALID_INDEX, this.HidePlayerEntityHandle = void 0, this.FinishCallback = void 0, this.Type = void 0, this.RelativeTransform = void 0, this.CurFinalPos = [], this.IsFadeEnd = [], this.CurLanguageAudio = 0, this.CurLevelSeqActor = void 0, this.CurSubtitleStartFrames = [], this.CurSubtitleEndFrames = [], this.CurShotStartFrames = [], this.CurShotEndFrames = [], this.CurStartFrame = 0, this.CurEndFrame = 0, this.CurFrameRate = 0, this.SelectedOption = 0, this.CurSubtitle = new SequenceDefine_1.PlotSubtitleConfig, this.NeedJumpWhenResume = !1, this.QteKeyFrames = [], this._Du = void 0, this.IsSubtitleConfigInit = !1, this.DefaultGuardTime = 0, this.DefaultAudioDelay = 0, this.DefaultAudioTransitionDuration = 0, this.EndLeastTime = void 0, this.UseRuntimeData = !0, this.HasPlayedBefore = !1, this.IsSeamless = !1, this.PoseSwitched = !1, this.MuteQteList = new Set, this.IsMuteAllQte = !1, this.DisableMotionBlurFrame = 0, this.BeginSwitchFrame = 0, this.TwiceAnimFlag = !1, this.AdditionSeqDirector = void 0, this.NpcGroupPerform = new Array, this.NpcRelationMap = new Map, this.NeedHideNpcSet = new Set, this.PlotBindingVehicle = void 0, this.IsTempEnableDynamicStreamingSource = !1
    }
    get SeqMainCharacterModelConfig() {
        if (!this._Du) {
            var t = ModelManager_1.ModelManager.PlayerInfoModel.GetNumberPropById(9);
            let i = SequenceDefine_1.FEMALE_SEQ_MODEL_ID;
            t === LoginDefine_1.ELoginSex.Boy && (i = SequenceDefine_1.MALE_SEQ_MODEL_ID);
            t = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(0, i.toString());
            this._Du = t
        }
        return this._Du
    }
    Reset() {
        this.IsPaused = void 0, this.Config = void 0, this.SequenceData = void 0, this.BindingActorMap.clear(), this.BindingEntityMap.clear(), this.ControlEntityMap.clear(), this.FrameEvents.clear(), this.ActionQueue.Clear(), this.FrameEventsMap.clear(), this.IsViewTargetControl = void 0, this.IsSubtitleUiUse = void 0, this.PreviousMotionBlur = void 0, this.SubSeqLen = void 0, this.SubSeqIndex = FlowSequence_1.INVALID_INDEX, this.PlayRate = 1, this.SeqMainCharacter = void 0, this.NeedsQueueLatentAction = void 0, this.CurLevelSeqActor = void 0, this.LatentActions.length = 0, this.LastIndex = FlowSequence_1.INVALID_INDEX, this.NextIndex = FlowSequence_1.INVALID_INDEX, this.HidePlayerEntityHandle = void 0, this.CurSubtitleStartFrames.length = 0, this.CurSubtitleEndFrames.length = 0, this.CurShotStartFrames.length = 0, this.CurShotEndFrames.length = 0, this.CurFinalPos.length = 0, this.IsFadeEnd.length = 0, this.CurStartFrame = void 0, this.CurEndFrame = void 0, this.CurFrameRate = void 0, this.SelectedOption = void 0, this.CurSubtitle.Clear(), this.Type = void 0, this.RelativeTransform = void 0, this.CurLanguageAudio = 0, this.NeedJumpWhenResume = !1, this.AdditionSeqDirector = void 0, this.BlendInCharacters = new Array, this.BlendOutCharacters = new Array, this.NpcGroupPerform.length = 0, this.NpcRelationMap.clear(), this.NeedHideNpcSet.clear(), this.QteKeyFrames.length = 0, this.PlotBindingVehicle = void 0, this.IsTempEnableDynamicStreamingSource = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 38, "清理引用数据-SequenceModel")
    }
    GetCurrentSequence() {
        return this.SubSeqIndex < this.SubSeqLen ? this.SequenceData?.剧情资源.Get(this.SubSeqIndex) : void 0
    }
    GetCurrentKeyFramesInfo() {
        return this.SequenceData?.GeneratedData?.KeyFrames.IsValidIndex(this.SubSeqIndex) ? this.SequenceData.GeneratedData.KeyFrames.Get(this.SubSeqIndex) : void 0
    }
    IsFinish() {
        return this.SubSeqIndex === FlowSequence_1.FINISH_INDEX
    }
    WillFinish() {
        return this.NextIndex === FlowSequence_1.FINISH_INDEX
    }
    QueueLatentAction(i) {
        this.LatentActions.push(i)
    }
    RunLatentActions() {
        for (const i of this.LatentActions) i();
        this.LatentActions.length = 0
    }
    GetLastFadeEnd() {
        return 0 <= this.LastIndex && this.IsFadeEnd.length > this.LastIndex && this.IsFadeEnd[this.LastIndex]
    }
    GetLastTransform() {
        return 0 <= this.LastIndex && this.CurFinalPos.length > this.LastIndex ? this.CurFinalPos[this.LastIndex] : void 0
    }
    GetFrameEvents(i) {
        return this.FrameEvents.get(i)
    }
    GetType() {
        return this.Type || this.UseRuntimeData || (this.Type = this.SequenceData.类型), this.Type
    }
    HasSubtitle() {
        return 0 !== this.CurSubtitleStartFrames.length && 0 !== this.CurSubtitleEndFrames.length
    }
    get IsEnding() {
        return 5 === this.State
    }
    get IsPlaying() {
        return 0 !== this.State
    }
    AddFinalPos(i) {
        var t;
        i || this.CurFinalPos.push(i), this.RelativeTransform ? (t = Transform_1.Transform.Create(), i.ComposeTransforms(this.RelativeTransform, t), this.CurFinalPos.push(t)) : this.CurFinalPos.push(i)
    }
}
exports.SequenceModel = SequenceModel;
//# sourceMappingURL=SequenceModel.js.map