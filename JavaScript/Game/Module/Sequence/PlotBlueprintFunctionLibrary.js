"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
CreateCharacterController_1 = require("../CreateCharacter/CreateCharacterController");
GeneralLogicTreeUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeUtil");
PlotController_1 = require("../Plot/PlotController");
SequenceController_1 = require("../Plot/Sequence/SequenceController");
FRAME_PER_SECOND = 30;
class PlotBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static IsInSequence()
    {
        return ModelManager_1.ModelManager.PlotModel.IsInPlot && ("LevelA" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel || "LevelB" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel)
    }
    static SkipCurrentSequence()
    {}
    static PauseSequence()
    {}
    static ResumeSequence()
    {}
    static UseEnterMoveMode(e)
    {}
    static StartPlotTs(e)
    {
        ModelManager_1.ModelManager.PlotModel.IsInPlot && "LevelD" !== ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 17, "当前正在播放其他剧情，不允许打断") : ControllerHolder_1.ControllerHolder.FlowController.StartFlowByRes(e)
    }
    static IsInPerformingPlot()
    {
        return !!ModelManager_1.ModelManager.PlotModel && (ModelManager_1.ModelManager.PlotModel.IsInInteraction || ModelManager_1.ModelManager.PlotModel.IsInPlot && "LevelD" !== ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel)
    }
    static TriggerBlackSequence()
    {
        PlotController_1.PlotController.TriggerBlackSequence()
    }
    static ChangePlotWeather(e, t, r)
    {
        PlotController_1.PlotController.ChangeWeather(e, t, r)
    }
    static ChangePlotTimeOfDay(e, t, r, a)
    {
        PlotController_1.PlotController.ChangePlotTimeOfDay(e, t, r, a / FRAME_PER_SECOND)
    }
    static ExecuteSequenceEvents(e)
    {
        SequenceController_1.SequenceController.RunSequenceFrameEvents(e)
    }
    static ExecuteEntitySequenceEvents(e, t)
    {
        var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
        r?.IsInit ? r.Entity?.GetComponent(183)?.ExecuteEvent(e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "场景引用Sequence帧事件找不到实体", ["key", e], ["id", t])
    }
    static TriggerCutChange()
    {
        SequenceController_1.SequenceController.TriggerCutChange()
    }
    static OpenChapterUi(e, t)
    {
        GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.OpenChapterViewV2(e, t, !0)
    }
    static ShowLogo(e)
    {
        SequenceController_1.SequenceController.ShowLogo(e)
    }
    static OpenUiView(e, t, r, a; n = !0; o = !1)
    {
        switch (ModelManager_1.ModelManager.WorldLevelModel.Sex)
        {
            case 0:
                SequenceController_1.SequenceController.OpenUiView(t, a, n, o);
                break;
            case 1:
                SequenceController_1.SequenceController.OpenUiView(e, r, n, o)
        }
    }
    static OpenUiViewInArray(e, t, r, a; n = !1)
    {
        switch (ModelManager_1.ModelManager.WorldLevelModel.Sex)
        {
            case 0:
                var o = (0, puerts_1.$unref)(a);
                SequenceController_1.SequenceController.OpenUiViewForArray(t, o, n);
                break;
            case 1:
                o = (0, puerts_1.$unref)(r);
                SequenceController_1.SequenceController.OpenUiViewForArray(e, o, n)
        }
    }
    static PlayUiLevelSequence(e)
    {
        SequenceController_1.SequenceController.PlayUiLevelSequence(e)
    }
    static CloseUiView()
    {
        SequenceController_1.SequenceController.CloseUiView()
    }
    static PlaySpineAnim(e; t = !0)
    {
        SequenceController_1.SequenceController.PlaySpineAnim(e, t)
    }
    static PlaySpineAnimForGender(e, t; r = !0)
    {
        switch (ModelManager_1.ModelManager.WorldLevelModel.Sex)
        {
            case 0:
                SequenceController_1.SequenceController.PlaySpineAnim(t, r);
                break;
            case 1:
                SequenceController_1.SequenceController.PlaySpineAnim(e, r)
        }
    }
    static PlaySpineAnimForGenderInArray(e, t)
    {
        switch (ModelManager_1.ModelManager.WorldLevelModel.Sex)
        {
            case 0:
                var r = (0, puerts_1.$unref)(t);
                SequenceController_1.SequenceController.PlaySpineAnimInArray(r);
                break;
            case 1:
                r = (0, puerts_1.$unref)(e);
                SequenceController_1.SequenceController.PlaySpineAnimInArray(r)
        }
    }
    static CloseSpineAnim(e)
    {
        SequenceController_1.SequenceController.CloseSpineAnim(e)
    }
    static CloseSpineAnimInArray(e)
    {
        e = (0, puerts_1.$unref)(e);
        SequenceController_1.SequenceController.CloseSpineAnimInArray(e)
    }
    static AdditionSeqPlay(e, t, r, a)
    {
        e ? SequenceController_1.SequenceController.AdditionSeqPlay(e, t, r, a) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Level", 46, "AdditionSeqPlay 没找到LevelSequence")
    }
    static AdditionSeqEnd()
    {
        SequenceController_1.SequenceController.AdditionSeqEnd()
    }
    static OpenPlotNameView(e, t)
    {}
    static OpenMultiTextCaption(e, r)
    {
        e ? r <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "OpenMultiTextCaption未配置有效duration，不打开字幕", ["duration", r]) : (e = {
            TidSubtitleText: e
        }, UiManager_1.UiManager.OpenViewByPlot("PlotWordArtCaptionView", e, (e, t) =>
        {
            e && TimerSystem_1.TimerSystem.Delay(() =>
            {
                UiManager_1.UiManager.CloseViewById(t)
            }, r * CommonDefine_1.MILLIONSECOND_PER_SECOND)
        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "OpenMultiTextCaption未配置textId，不打开字幕")
    }
    static OpenArtWord2dView(e)
    {
        e ? (e = {
            SequenceName: e
        }, UiManager_1.UiManager.OpenViewByPlot("PlotArtWord2dView", e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "OpenArtWord2dView未配置sequenceName, 不打开界面")
    }
    static SwitchArtWord2dMark()
    {
        var e = UiManager_1.UiManager.GetViewByName("PlotArtWord2dView");
        e ? e.SwitchToNextMark() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "SwitchArtWord2dMark时界面未打开, 忽略")
    }
    static CloseArtWord2dView()
    {
        UiManager_1.UiManager.CloseView("PlotArtWord2dView")
    }
    static ShowNameInput()
    {
        CreateCharacterController_1.CreateCharacterController.TriggerInputName()
    }
    static AddBurstEyeRenderingMaterial(e)
    {
        CreateCharacterController_1.CreateCharacterController.AddBurstEyeRenderingMaterial(e)
    }
    static RemoveBurstEyeRenderingMaterial(e)
    {
        CreateCharacterController_1.CreateCharacterController.RemoveBurstEyeRenderingMaterial(e)
    }
    static AddInteractTagToInteractingGravityMachine()
    {
        ModelManager_1.ModelManager.GravityFlipModel.GravityFlipComp?.AddInteractTag()
    }
    static RemoveInteractTagFromInteractingGravityMachine()
    {
        ModelManager_1.ModelManager.GravityFlipModel.GravityFlipComp?.RemoveInteractTag()
    }
    static TriggerTagToInteractingGravityMachine(e)
    {
        var t = ModelManager_1.ModelManager.GravityFlipModel.GravityFlipEntity?.GetComponent(229);
        e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.TagName);
        t?.HasTag(e) && t?.RemoveTag(e), t?.AddTag(e)
    }
    static ShowBgIcon(t, r, a)
    {
        ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.RunWithPlotSubtitleView("ShowBgIcon"; e =>
        {
            e.SetIconBySequence(t, r, a)
        })
    }
    static BindItemInspectActor(e)
    {
        var t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor;
        t?.IsValid() && (t = t.SequencePlayer.GetSpawnedActorByGuid(e.Guid, !0))?.IsValid() && ControllerHolder_1.ControllerHolder.ItemInspectController.BindItemInspectActor(t)
    }
    static EnablePlotInteract(e)
    {
        ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.EnableInteractPlot(e, !1, "Blueprint")
    }
    static EnableCameraShake(e, t)
    {
        ControllerHolder_1.ControllerHolder.SequenceController.EnableCameraShake(e, t)
    }
    static NeedFlowAdaption()
    {
        return !!GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.FlowAdaptation)
    }
    static OpenCaptionImage(e, t, r, a)
    {
        ControllerHolder_1.ControllerHolder.PlotCaptionImageController.OpenAsync(e, t,
        {
            UiStartAnimName: r,
            UiEndAnimName: a
        })
    }
    static ExecutePianoSequenceEvent(e)
    {
        ControllerHolder_1.ControllerHolder.PianoGameplayController.ExecutePianoSequenceEvent(e)
    }
}
exports.default = PlotBlueprintFunctionLibrary;
//# sourceMappingURL=PlotBlueprintFunctionLibrary.js.map
