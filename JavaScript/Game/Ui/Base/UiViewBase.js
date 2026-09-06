"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiViewBase = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioController_1 = require("../../../Core/Audio/AudioController");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsDeviceRenderDefine_1 = require("../../GameSettings/GameSettingsDeviceRenderDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
BlackScreenController_1 = require("../../Module/BlackScreen/BlackScreenController");
UiBehaviourHomeBtn_1 = require("../../Module/UiComponent/UiHomeButton/UiBehaviourHomeBtn");
UiSceneManager_1 = require("../../Module/UiComponent/UiSceneManager");
UiNavigationNewController_1 = require("../../Module/UiNavigation/New/UiNavigationNewController");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
UiConfig_1 = require("../Define/UiConfig");
UiLayerType_1 = require("../Define/UiLayerType");
InputDistributeController_1 = require("../InputDistribute/InputDistributeController");
UiLayer_1 = require("../UiLayer");
UiManager_1 = require("../UiManager");
UiBehaviorAudio_1 = require("./UiAudioState/UiBehaviorAudio");
UiBehaviorUiBlur_1 = require("./UiBlur/UiBehaviorUiBlur");
UiPanelBase_1 = require("./UiPanelBase");
UiViewSequence_1 = require("./UiViewSequence");
class UiViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.Info = void 0;
        this.ChildPopView = void 0;
        this.UiViewSequence = void 0;
        this.UiBlurBehaviour = void 0;
        this.UiBehaviourHomeBtn = void 0;
        this.AudioEvent = void 0;
        this.Hur = !0;
        this.LastHide = !1;
        this.PlayEventResult = new AudioController_1.PlayResult;
        this.jur = !1;
        this.IsPreOpening = !1;
        this.Wur = void 0;
        this.IsExistInLeaveLevel = !1;
        this.OpenPromise = void 0;
        this.ClosePromise = void 0;
        this.ShowPromise = void 0;
        this.HidePromise = void 0;
        this.LoadScenePromise = void 0;
        this.IsDestroyByClear = !1;
        this.Kur = !1;
        this.MaskTag = "";
        this.Qur = (e, i) =>
        {
            0 === i && (this.Kur = !0; this.UiViewSequence.HasSequenceNameInPlaying(this.UiViewSequence.StartSequenceName) && this.UiViewSequence.StopSequenceByKey(this.UiViewSequence.StartSequenceName, !0, !0), InputDistributeController_1.InputDistributeController.UnBindActions(this.Info.SkipAnimActions; this.Qur))
        };
        this.gWt = new Queue_1.Queue;
        this.SkipLoadScene = !1;
        this.SkipReleaseScene = !1;
        this.SceneLoaded = !1;
        this.SkipRemoveBlackScreen = !1;
        this.Info = e;
        this.MaskTag = e.Name + this.ComponentId;
        this.MemoryTag = UiConfig_1.UiConfig.GetMemoryTag(e.Name)
    }
    get IsQueueView()
    {
        return void 0 !== this.Info && 0 <= this.Info.SortIndex
    }
    GetClosePromiseImplement()
    {
        return this.ClosePromise
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    async OnPlayingStartSequenceAsync()
    {}
    OnAfterPlayStartSequence()
    {}
    OnBeforePlayCloseSequence()
    {}
    async OnPlayingCloseSequenceAsync()
    {}
    async OnPlayingHideSequenceAsync()
    {}
    OnCheckIfNeedScene()
    {
        return !0
    }
    OnHandleLoadScene()
    {}
    async HandlePostLoadSceneAsync(e)
    {
        await this.OnHandlePostLoadSceneAsync(e);
        this.OnHandlePostLoadScene(e)
    }
    async OnHandlePostLoadSceneAsync(e)
    {}
    OnHandlePostLoadScene(e)
    {}
    OnHandleReleaseScene()
    {}
    async HandlePreReleaseSceneAsync(e)
    {
        await this.OnHandlePreReleaseSceneAsync(e)
    }
    async OnHandlePreReleaseSceneAsync(e)
    {}
    CloseMe(i)
    {
        this.CloseMeAsync().then(() =>
        {
            i?.(!0)
        }; e =>
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16, "[CloseMe]流程执行异常", e, ["error", e.message], ["ViewName";
this.Info.Name]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[CloseMe]流程执行异常", ["ViewName";
this.Info.Name], ["error", e]), i?.(!1)
        })
    }
    async CloseMeAsync()
    {
        return UiManager_1.UiManager.CloseViewImplementAsync(this, !0, !0)
    }
    GetViewId()
    {
        return this.ComponentId
    }
    PlaySequence(e; i = void 0; t = !1)
    {
        this.PlaySequenceAsync(e, t).then(i)
    }
    async PlaySequenceAsync(e; i = !1; t = !1; s = void 0)
    {
        var n = new CustomPromise_1.CustomPromise;
        await this.UiViewSequence.PlaySequenceAsync(e, n, i, t, s)
    }
    PlayOrReplaySequence(e; i = !1; t = void 0)
    {
        this.UiViewSequence.PlayOrReplaySequenceByName(e, i, t)
    }
    SetAudioEvent(e)
    {
        this.AudioEvent = e
    }
    RegisterUiBehavior()
    {
        this.Xur();
        this.$ur();
        this.Yur();
        this.mrm()
    }
    Jur(e; i = void 0)
    {
        this.PlaySequence(e, i, 0 < (this.Info.Type & UiLayerType_1.BLOCKCLICK_TYPE))
    }
    async zur(e)
    {
        await this.PlaySequenceAsync(e, 0 < (this.Info.Type & UiLayerType_1.BLOCKCLICK_TYPE))
    }
    PauseCurrentSequence()
    {
        this.UiViewSequence?.PauseSequence()
    }
    ResumeCurrentSequence()
    {
        this.UiViewSequence?.ResumeSequence()
    }
    Xur()
    {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.UiViewSequence.SetSequenceName(this.OpenParam);
        this.AddUiBehavior(this.UiViewSequence)
    }
    $ur()
    {
        var e = new UiBehaviorUiBlur_1.UiBehaviourUiBlur;
        (this.UiBlurBehaviour = e).SetCurrentLayer(this.Info.Type);
        e.SetViewInfo(this);
        this.AddUiBehavior(e)
    }
    Yur()
    {
        var e = new UiBehaviorAudio_1.UiBehaviorAudio(this);
        this.AddUiBehavior(e)
    }
    mrm()
    {
        var e = new UiBehaviourHomeBtn_1.UiBehaviourHomeBtn;
        (this.UiBehaviourHomeBtn = e).SetViewInfo(this);
        this.AddUiBehavior(e)
    }
    GetUiAudioComponent()
    {
        return (this.ChildPopView ? this.ChildPopView.GetPopViewRootActor() : this.RootActor).GetComponentByClass(UE.UIViewAudioEffectComponent.StaticClass())
    }
    GetLoopAudioEvent()
    {
        return this.OnGetLoopAudioEvent()
    }
    GetLoopAudioEventSwitch()
    {
        return !0
    }
    Zur()
    {
        var e, i;
        return this.IsPreOpening ? UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pool) : (e = this.GetLayer()) === UiLayerType_1.ELayerType.Float ? (i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiFloatConfig(this.Info.Name)).OnlyShowInMain ? UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.BattleFloat, i.RootItemIndex) : UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.Float, i.RootItemIndex) : e === UiLayerType_1.ELayerType.Loading ? UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.Loading, UiLayerType_1.LOADING_VIEW_NODE_TYPE) : UiLayer_1.UiLayer.GetLayerRootUiItem(e)
    }
    InitRootActorLoadInfo()
    {
        var e = this.Info;
        this.SetRootActorLoadInfoByPath(e.UiPath; this.Zur(); 1 === e.SourceType, e.IsPermanent)
    }
    OnBeforeCreateImplementImplement()
    {}
    OnBeforeCreateImplement()
    {
        this.RegisterUiBehavior();
        this.OnBeforeCreateImplementImplement()
    }
    OnAfterCreateImplement()
    {
        (this.IsExistInLeaveLevel || UiManager_1.UiManager.IsLockOpen) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "场景切换过程中, 设置无缝加载标记"); this.tcr())
    }
    tcr()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "SetViewPermanent", ["ViewName";
this.Info.Name]), LguiUtil_1.LguiUtil.SetActorIsPermanent(this.GetOriginalActor(), !0, !0);
        this.ChildPopView && this.ChildPopView?.SetViewPermanent()
    }
    async OnCreateAsyncImplementImplement()
    {}
    OnStartImplementImplement()
    {}
    OnStartImplement()
    {
        this.SetAudioEvent(this.Info.AudioEvent);
        this.jur = UE.LGUIBPLibrary.GetWorldUISceneRendering(this.GetRootActor());
        this.Hur = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewLoadCompleted; this.Info.Name), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewDone; this.Info.Name, this);
        this.UiViewSequence.AddSequenceStartEvent(this.UiViewSequence.StartSequenceName, () =>
        {
            this.Kur = !1, TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                InputDistributeController_1.InputDistributeController.BindActions(this.Info.SkipAnimActions; this.Qur)
            })
        });
        this.UiViewSequence.AddSequenceFinishEvent(this.UiViewSequence.StartSequenceName, () =>
        {
            InputDistributeController_1.InputDistributeController.UnBindActions(this.Info.SkipAnimActions; this.Qur)
        });
        this.OnStartImplementImplement()
    }
    OnBeforeShowImplementImplement()
    {}
    async OnBeforeShowAsyncImplement()
    {
        await Promise.all([this.lym();
this.LoadScene()]);
        this.LoadScenePromise?.SetResult(void 0);
        this.SceneLoaded && !this.SkipRemoveBlackScreen && BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close"; this.Info.Name; this.GetBlackScreenStyleOnOpen())
    }
    async OnBeforeShowAsyncImplementImplement()
    {}
    async lym()
    {
        await this.OnBeforeShowAsyncImplementImplement()
    }
    OnBeforeShowImplement()
    {
        this.OnAddEventListener();
        this.OnBeforeShowImplementImplement();
        this.ApplyPerformanceLimit()
    }
    async OnShowAsyncImplementImplement()
    {
        this.Hur ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "播放界面动画Start(开始)", ["ViewName";
this.Info.Name], ["SequenceName";
this.UiViewSequence.StartSequenceName]), !this.Info.IsPermanent && this.IsExistInLeaveLevel || await Promise.all([this.zur(this.UiViewSequence.StartSequenceName);
this.OnPlayingStartSequenceAsync()]); this.OnAfterPlayStartSequence(); this.UiViewSequence?.PlaySequencePurely("AutoLoop"); this.Hur = !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "播放界面动画Show(开始)", ["ViewName";
this.Info.Name], ["SequenceName";
this.UiViewSequence.ShowSequenceName]), await this.zur(this.UiViewSequence.ShowSequenceName));
        this.ApplyPerformanceSeqLimit();
        this.Info.IsFullScreen && UE.LGUIBPLibrary.SetIsFullScreenUIRendering(this.GetRootActor(), !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "播放界面动画(结束)", ["ViewName";
this.Info.Name])
    }
    TryEmitInterruptOpExitView()
    {
        this.Kur && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 38, "跳过界面动画Start流程,关闭界面", ["ViewName";
this.Info.Name]), UiNavigationNewController_1.UiNavigationNewController.HotKeyCloseView(); this.Kur = !1)
    }
    OnShowAsyncImplementImplementCompatible()
    {
        this.LoadScene();
        this.Hur ? (this.Jur(this.UiViewSequence.StartSequenceName); this.OnAfterPlayStartSequence(); this.UiViewSequence?.PlaySequencePurely("AutoLoop"); this.Hur = !1) : this.Jur(this.UiViewSequence.ShowSequenceName)
    }
    OnAfterShowImplement()
    {
        this.OpenPromise?.SetResult(!0);
        this.ShowPromise?.SetResult(void 0);
        this.HandleAllLoadingFinishOperation(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewShow; this.Info.Name, this), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 96, "界面显示完成", ["ViewName";
this.Info.Name])
    }
    OnFinishShowImplementImplement()
    {
        this.OnFinishShowImplementImplementImplement()
    }
    OnFinishShowImplementImplementImplement()
    {}
    HandleCacheShowActionFailIfIsPair()
    {
        this.Hur && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "界面在首次打开时已经执行了Hide逻辑,Show逻辑不生效", ["ViewName";
this.Info.Name], ["ComponentId";
this.ComponentId]); this.OpenPromise?.SetResult(!0))
    }
    async OnHideAsyncImplementImplement()
    {
        this.CancelPerformanceSeqLimit();
        this.Info.IsFullScreen && UE.LGUIBPLibrary.SetIsFullScreenUIRendering(this.GetRootActor(); this.jur);
        this.WaitToDestroy || (this.LastHide ? (this.LastHide = !1; this.OnBeforePlayCloseSequence(), await Promise.all([this.icr();
this.OnPlayingCloseSequenceAsync()])) : await Promise.all([this.WKp();
this.OnPlayingHideSequenceAsync()])), await this.ReleaseScene()
    }
    OnHideAsyncImplementImplementCompatible()
    {
        this.CancelPerformanceSeqLimit();
        this.Info.IsFullScreen && UE.LGUIBPLibrary.SetIsFullScreenUIRendering(this.GetRootActor(); this.jur);
        this.LastHide ? (this.LastHide = !1; this.OnBeforePlayCloseSequence(); this.Jur(this.UiViewSequence.CloseSequenceName)) : this.Jur(this.UiViewSequence.HideSequenceName);
        this.ReleaseScene()
    }
    OnAfterHideImplementImplement()
    {}
    OnAfterHideImplement()
    {
        this.OnAfterHideImplementImplement();
        this.OnRemoveEventListener(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnViewHidden; this.Info.Name);
        this.CancelPerformanceLimit();
        this.HidePromise?.SetResult(void 0)
    }
    async OnDestroyAsyncImplementImplement()
    {
        return this.ChildPopView = void 0;
        this.ResetOperationQueue(), UiManager_1.UiManager.RemoveView(this.GetViewId()), Promise.resolve()
    }
    OnDestroyAsyncImplementImplementCompatible()
    {
        this.ChildPopView = void 0;
        this.ResetOperationQueue(), UiManager_1.UiManager.RemoveView(this.GetViewId())
    }
    OnAfterDestroyImplement()
    {
        this.ClosePromise?.SetResult(void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CloseView; this.Info.Name; this.GetViewId());
        this.Info.NeedGc && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 38, "执行Force GC", ["ViewName";
this.Info.Name]), ControllerHolder_1.ControllerHolder.WorldController.ManuallyGarbageCollection(0), ControllerHolder_1.ControllerHolder.WorldController.ForceGarbageCollection(!1))
    }
    AddChildViewById(e)
    {
        this.AddChild(UiManager_1.UiManager.GetView(e))
    }
    async icr()
    {
        var e = this.UiViewSequence.CloseSequenceName;
        e && await this.zur(e)
    }
    async WKp()
    {
        var e = this.UiViewSequence.HideSequenceName;
        e && await this.zur(e)
    }
    DeleteCloseSequence()
    {
        this.UiViewSequence.CloseSequenceName = void 0
    }
    GetLayer()
    {
        return this.OnGetLayer()
    }
    OnGetLayer()
    {
        return this.Info.Type
    }
    GetTimeDilation()
    {
        return this.OnGetTimeDilation()
    }
    OnGetTimeDilation()
    {
        return this.Info.TimeDilation
    }
    OnGetLoopAudioEvent()
    {
        return this.Info.LoopAudioEvent
    }
    RefreshUiBlurBehaviour()
    {
        this.UiBlurBehaviour?.RefreshBlur()
    }
    GetBlurRootItem()
    {
        return this.OnGetBlurRootItem()
    }
    OnGetBlurRootItem()
    {
        return this.RootItem
    }
    SetLoadingFinishOperation(e)
    {
        this.gWt.Push(e)
    }
    HandleAllLoadingFinishOperation()
    {
        for (; 0 < this.gWt.Size;) this.gWt.Pop()?.()
    }
    ResetOperationQueue()
    {
        this.gWt.Clear()
    }
    GetCsRootItem()
    {
        var e, i;
        if (this.IsCsViewProxy) return e = (this.Info?.Name ?? "") + "CSRootItem";
        i = (0, puerts_1.$ref)(void 0), UE.KuroVariableFunctionLibrary.GetObject(e, i) ? (0, puerts_1.$unref)(i) : void 0
    }
    GetBlackScreenTypeOnOpenViewLoadScene()
    {
        return "Start"
    }
    GetBlackScreenTypeOnShowViewLoadScene()
    {
        return "Start"
    }
    GetBlackScreenStyle()
    {
        return "Default"
    }
    GetBlackScreenStyleOnOpen()
    {
        return this.GetBlackScreenStyle()
    }
    GetBlackScreenStyleOnClose()
    {
        return this.GetBlackScreenStyle()
    }
    WillLoadScene()
    {
        return !this.SkipLoadScene && !StringUtils_1.StringUtils.IsEmpty(this.Info.SceneId) && this.OnCheckIfNeedScene() && UiSceneManager_1.UiSceneManager.CurUiSceneId !== this.Info.SceneId
    }
    WillReleaseScene()
    {
        return !this.SkipReleaseScene && this.SceneLoaded
    }
    async LoadScene()
    {
        this.WillLoadScene() ? (this.SceneLoaded = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "开始加载UI场景", ["ViewName";
this.Info.Name], ["SceneId";
this.Info.SceneId]), await UiSceneManager_1.UiSceneManager.LoadScene(this.Info.SceneId, () =>
        {
            this.OnHandleLoadScene()
        }), await this.HandlePostLoadSceneAsync(!0)) : (this.SkipLoadScene = !1, await this.HandlePostLoadSceneAsync(!1))
    }
    async ReleaseScene()
    {
        this.WillReleaseScene() ? (this.SceneLoaded = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 16, "开始释放UI场景", ["ViewName";
this.Info.Name], ["SceneId";
this.Info.SceneId]), await this.HandlePreReleaseSceneAsync(!0), await UiSceneManager_1.UiSceneManager.ExitScene(); this.OnHandleReleaseScene()) : (await this.HandlePreReleaseSceneAsync(!1); this.SkipReleaseScene = !1)
    }
    OnPreOpen()
    {
        this.IsPreOpening = !0;
        this.Wur = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiCore", 16, "[PreOpeningTimerId] 预打开界面超时未调用打开, 自动销毁界面", ["ViewName";
this.Info.Name]);
            this.Destroy(), UiManager_1.UiManager.RemovePreOpenView(this.GetViewId());
            this.Wur = void 0
        }, 6e4)
    }
    OnOpenAfterPreOpened()
    {
        this.IsPreOpening = !1, TimerSystem_1.GameplayTimerSystem.Has(this.Wur) && TimerSystem_1.GameplayTimerSystem.Remove(this.Wur);
        this.Wur = void 0;
        this.GetOriginalItem()?.SetUIParent(this.Zur())
    }
    SetParentUiItem(e)
    {
        this.ParentUiItem !== e && (this.ParentUiItem = e; e = this.GetRootItem()) && e.SetUIParent(this.ParentUiItem)
    }
    async ClearAsync()
    {
        this.IsDestroyByClear = !0, await this.OpenPromise?.Promise;
        this.Destroy(() =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCore", 10, "[Clear] 完成销毁的界面", ["Name";
this.constructor.name], ["ComponentId";
this.ComponentId])
        })
    }
    AfterOnCreate()
    {
        super.AfterOnCreate(), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsViewOnCreateAsync; this.Info.Name; this.GetViewId())
    }
    AfterOnBeforeStart()
    {
        super.AfterOnBeforeStart(), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsBeforeStartAsync; this.Info.Name; this.GetViewId())
    }
    AfterOnBeforeHide()
    {
        super.AfterOnBeforeHide(), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsOnBeforeHideAsync; this.Info.Name; this.GetViewId())
    }
    AfterOnBeforeShowAsyncImplementImplement()
    {
        EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsNotifyCsOnBeforeShowAsyncImplementImplement; this.Info.Name; this.GetViewId())
    }
    OnAfterShowFinish()
    {
        this.AfterOnBeforeShowAsyncImplementImplement()
    }
    Gx0()
    {
        switch (this.Info.LockWorldRender)
        {
            case 0:
                return this.Info.Type === UiLayerType_1.ELayerType.Normal && StringUtils_1.StringUtils.IsEmpty(this.Info.SceneId);
            case 1:
                return !0;
            default:
                return !1
        }
    }
    ApplyPerformanceLimit()
    {
        var e = this.Gx0();
        (e || this.Info.LockFrameRate) && GameSettingsDeviceRender_1.GameSettingsDeviceRender.ApplyPerformanceLimit(this.Info.Name, e; this.Info.LockFrameRate)
    }
    CancelPerformanceLimit()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelPerformanceLimit(this.Info.Name)
    }
    ApplyPerformanceSeqLimit()
    {
        var e = 3 === this.Info.LockWorldRender;
        (e || this.Info.LockFrameRate) && GameSettingsDeviceRender_1.GameSettingsDeviceRender.ApplyPerformanceLimit(this.Info.Name + GameSettingsDeviceRenderDefine_1.PERFORMENCELIMIT_SEQ_TAIL, e; this.Info.LockFrameRate)
    }
    CancelPerformanceSeqLimit()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelPerformanceLimit(this.Info.Name + GameSettingsDeviceRenderDefine_1.PERFORMENCELIMIT_SEQ_TAIL)
    }
}
exports.UiViewBase = UiViewBase;
//# sourceMappingURL=UiViewBase.js.map
