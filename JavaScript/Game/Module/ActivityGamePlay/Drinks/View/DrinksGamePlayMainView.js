"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksGamePlayMainView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    DrinksDefine_1 = require("../DrinksDefine"),
    DrinkBubblePanel_1 = require("./Item/DrinkBubblePanel"),
    DrinksBlackMask_1 = require("./Item/DrinksBlackMask"),
    DrinksCurrentStatePanel_1 = require("./Item/DrinksCurrentStatePanel"),
    DrinksDialogBubble_1 = require("./Item/DrinksDialogBubble"),
    DrinksFlavorBubblePanel_1 = require("./Item/DrinksFlavorBubblePanel"),
    DrinksMenuPanel_1 = require("./Item/DrinksMenuPanel"),
    DrinksQTEPanel_1 = require("./Item/DrinksQTEPanel"),
    DrinksRoleStateItem_1 = require("./Item/DrinksRoleStateItem"),
    DrinksTopStepPanel_1 = require("./Item/DrinksTopStepPanel"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation");
class DrinksGamePlayMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.RoleStatePanel = void 0, this.TopPanel = void 0, this
            .MenuPanel = void 0, this.CurValuePanel = void 0, this.QTEPanel = void 0, this.BubblePanel = void 0,
            this.BubbleFlavorPanel = void 0, this.DialogBubble = void 0, this.MaskPanel = void 0, this
            .NeedTickQTE = !1, this.StopTickOnClickClose = !1, this.QTELevelSequence = void 0, this
            .NeedShowPlayer = !1, this.CurCameraName = "", this.HasInitCamera = !1, this.lyt = () => {
                this.StopTickOnClickClose = !0;
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(431);
                e.IsEscViewTriggerCallBack = !1, e.FunctionMap.set(0, () => {
                    this.StopTickOnClickClose = !1
                }), e.FunctionMap.set(1, () => {
                    this.NeedTickQTE = !1, ModelManager_1.ModelManager.DrinksModel.RestartGame(),
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyGuideBreakFocus)
                }), e.FunctionMap.set(2, () => {
                    var e = ModelManager_1.ModelManager.DrinksModel.GetSceneController();
                    3 === ModelManager_1.ModelManager.DrinksModel.GameplayOpenWay && e.ShowNpc(), e
                        .Destroy(!0), this.NeedShowPlayer = !0, this.CloseMe(), ModelManager_1
                        .ModelManager.DrinksModel.GameplayIsMainQuest && ModelManager_1.ModelManager
                        .DrinksModel.HideMainQuestNpcByEntityId()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.pXf = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(430);
                e.FunctionMap.set(2, () => {
                        ModelManager_1.ModelManager.DrinksModel.BackToPrevStep()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyGuideBreakFocus)
            }, this.oyg = e => {
                "RigthUIout" === e ? UiLayer_1.UiLayer.SetShowMaskLayer("DrinksGameplayView", !1) : "Qteout" ===
                    e && this.QTEPanel.OnFadeSequenceEnd()
            }, this.P9g = e => {
                "HelpView" === e && (this.StopTickOnClickClose = !1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.pXf]
        ]
    }
    async OnBeforeStartAsync() {
        this.RegisterProxy();
        var e = [],
            i = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(
                    this.lyt), this.lqe.SetHelpBtnActive(!0), this.lqe.SetHelpCallBack(() => {
                    this.StopTickOnClickClose = !0, ControllerHolder_1.ControllerHolder.HelpController
                        .OpenHelpById(DrinksDefine_1.DRINKS_HELP_ID)
                }), this.RoleStatePanel = new DrinksRoleStateItem_1.DrinksRoleStateItem, e.push(this
                    .RoleStatePanel.CreateThenShowByActorAsync(this.GetItem(1)
                        .GetOwner())), this.TopPanel = new DrinksTopStepPanel_1.DrinksTopStepPanel, e.push(this
                    .TopPanel.CreateThenShowByActorAsync(this.GetItem(2)
                        .GetOwner())), this.MenuPanel = new DrinksMenuPanel_1.DrinksMenuPanel, e.push(this
                    .MenuPanel.CreateThenShowByActorAsync(this.GetItem(3)
                        .GetOwner())), this.CurValuePanel = new DrinksCurrentStatePanel_1
                .DrinksCurrentStatePanel, e.push(this.CurValuePanel.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.QTEPanel = new DrinksQTEPanel_1.DrinksQTEPanel, e.push(this.QTEPanel
                    .CreateThenShowByActorAsync(this.GetItem(6)
                        .GetOwner())), this.BubblePanel = new DrinkBubblePanel_1.DrinksBubblePanel, e.push(this
                    .BubblePanel.CreateThenShowByActorAsync(this.GetItem(7)
                        .GetOwner())), this.BubbleFlavorPanel = new DrinksFlavorBubblePanel_1
                .DrinksFlavorBubblePanel, e.push(this.BubbleFlavorPanel.CreateThenShowByActorAsync(this.GetItem(
                        8)
                    .GetOwner())), this.DialogBubble = new DrinksDialogBubble_1.DrinksDialogBubble, e.push(this
                    .DialogBubble.CreateByActorAsync(this.GetItem(10)
                        .GetOwner())), this.MaskPanel = new DrinksBlackMask_1.DrinksBlackMask, e.push(this
                    .MaskPanel.CreateByActorAsync(this.GetItem(9)
                        .GetOwner())), ModelManager_1.ModelManager.DrinksModel.GetSceneController());
        e.push(i.InitOnGameStart()), await Promise.all(e), this.DialogBubble.SetUiActive(!1), this.MaskPanel
            .SetUiActive(!1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.P9g)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.P9g)
    }
    OnStart() {
        this.QTELevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .QTELevelSequence.BindSequenceCloseEvent(this.oyg), this.OnGameCurrentStepStart()
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor()
    }
    OnBeforeHide() {
        this.ResumeTimeDilation()
    }
    OnBeforeDestroy() {
        this.NeedShowPlayer && 3 === ModelManager_1.ModelManager.DrinksModel.GameplayOpenWay &&
            UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), ModelManager_1.ModelManager
            .DrinksModel.RegisterProxy(!1)
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("DrinksGamePlayMainView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("DrinksGamePlayMainView")
    }
    PushCameraHandle(e, i, t) {
        this.HasInitCamera || (this.CurCameraName = e, this.HasInitCamera = !0, UiCameraAnimationController_1
            .UiCameraAnimationController.PushCameraHandle(e, i, t))
    }
    PushCamera(e) {
        e !== this.CurCameraName && this.HasInitCamera && (this.CurCameraName = e, e = ConfigManager_1
            .ConfigManager.UiCameraAnimationConfig.GetUiCameraMappingConfig(e), UiCameraAnimationManager_1
            .UiCameraAnimationManager.PushCameraHandleByHandleName(e.DefaultUiCameraSettingsName, !0, !0,
                "1001"))
    }
    PopCameraHandle(e, i, t, n) {
        UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(e, i, t, n)
    }
    OnTick(e) {
        this.NeedTickQTE && !this.StopTickOnClickClose && this.QTEPanel.OnTick(e)
    }
    RegisterProxy() {
        var e = ModelManager_1.ModelManager.DrinksModel;
        e.RegisterProxy(!0), e.GetProxy()
            .RegisterMainView(this)
    }
    OnGameCurrentStepStart() {
        var e;
        this.lqe?.SetCloseBtnActive(!0), this.lqe?.SetHelpBtnActive(!0), this.StopTickOnClickClose = !1, this
            .RefreshButtonState(), this.QTEPanel.SetUiActive(!1), this.TopPanel.UpdateStep(), this.CurValuePanel
            .UpdateStep(), this.QTELevelSequence?.PlayLevelSequenceByName("RigthUIin"), this.MenuPanel
            .UpdateOnStepStart(), this.BubblePanel.UpdateState(!1), this.BubbleFlavorPanel.RefreshOnStart(),
            ModelManager_1.ModelManager.DrinksModel.GetCurStep() < 4 ? this.PushCamera("DrinksGameplayView") : (
                e = ModelManager_1.ModelManager.DrinksModel.GetRoleId(), e = ConfigManager_1.ConfigManager
                .DrinksConfig.GetInviteConfigByRole(e), this.PushCamera(e.OrnamentCamera))
    }
    OnGameCurrentStepEnd() {
        this.RefreshButtonState(!0), this.TopPanel.UpdateStepItem(), this.BubblePanel.HideBubble()
    }
    OnDrinkBaseSelected(e, i) {
        this.TopPanel?.UpdateStepItem(), this.BubblePanel.UpdateState(i), this.CurValuePanel?.OnDrinkSelected(e)
    }
    OnBatchingSelected(e, i) {
        this.TopPanel?.UpdateStepItem(), i && 0 < e.size && this.MenuPanel?.SetRaycastOnStepEnd(), this
            .BubblePanel.UpdateState(i), this.CurValuePanel?.OnBatchingSelected(e)
    }
    OnNoBatchingConfirm() {
        this.MenuPanel?.SetRaycastOnStepEnd()
    }
    OnOrnamentSelected(e) {
        e && this.MenuPanel?.SetRaycastOnStepEnd(), this.RoleStatePanel?.RefreshCurState(), this.TopPanel
            ?.UpdateStepItem()
    }
    OnEnterDrinkBaseQTE() {
        this.RefreshButtonState(!0), this.DialogBubble.DeactivateBubble(!0), this.MenuPanel
            ?.SetRaycastOnStepEnd(), this.QTELevelSequence?.PlayLevelSequenceByName("RigthUIout"), this.QTEPanel
            .StartQTE(), this.BubblePanel.HideBubble()
    }
    UpdateRoleRequire() {
        this.RoleStatePanel?.RefreshCurState()
    }
    UpdateFlavorBubble() {
        this.RefreshButtonState(!0), this.DialogBubble.DeactivateBubble(!0), this.CurValuePanel
            .RefreshOnEnterSeq(), 1 < ModelManager_1.ModelManager.DrinksModel.GetCurStep() && (this.MenuPanel
                ?.SetRaycastOnStepEnd(), this.QTELevelSequence?.PlayLevelSequenceByName("RigthUIout")), this
            .BubblePanel.HideBubble(), this.BubbleFlavorPanel.Refresh()
    }
    ActivateDialogBubble(e, i) {
        this.DialogBubble.ActivateBubble(e, i)
    }
    DeactivateDialogBubble() {
        this.DialogBubble.DeactivateBubble(!0)
    }
    ShowBackMask(e) {
        return this.MaskPanel.ShowBackMask(e)
    }
    RefreshButtonState(e = !1) {
        var i = 0 !== ModelManager_1.ModelManager.DrinksModel.GetCurStep();
        this.GetButton(4)
            ?.RootUIComp.SetUIActive(i && !e)
    }
    SetNeedTickQTE(e) {
        (this.NeedTickQTE = e) ? this.QTELevelSequence?.PlayLevelSequenceByName("Qtein"): (this.QTELevelSequence
            ?.IsPlayingSequence("Qtein") && this.QTELevelSequence?.StopCurrentSequence(!1, !0),
            TimerSystem_1.TimerSystem.Delay(() => {
                this.QTELevelSequence?.PlayLevelSequenceByName("Qteout")
            }, 1e3))
    }
    SetShakeCamera(e) {
        UiCameraAnimationController_1.UiCameraAnimationController.DeepCopyCamera(e), ControllerHolder_1
            .ControllerHolder.CameraController.SetViewTarget(UiCameraAnimationManager_1.UiCameraAnimationManager
                .UiCamera?.GetCameraActor(), "DrinksGameplayView")
    }
    HideCaptionClose() {
        this.lqe?.SetCloseBtnActive(!1), this.lqe?.SetHelpBtnActive(!1)
    }
    OnFinishMixing() {
        this.DeactivateDialogBubble(), this.SetUiActive(!1)
    }
    OnFinishMixingEnd() {
        var e = {
            Data: ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData(),
            RoleId: ModelManager_1.ModelManager.DrinksModel.GetRoleId(),
            IsGamePlay: !0
        };
        UiManager_1.UiManager.OpenView("DrinksShowView", e, () => {
            this.NeedShowPlayer = !1, this.CloseMe()
        })
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return "Ornament" === e[0] && (e = Number(e[1])) && (e = this.MenuPanel.GuideGetOrnamentItem(e)) ? [e,
            e] : void 0
    }
}
exports.DrinksGamePlayMainView = DrinksGamePlayMainView;
//# sourceMappingURL=DrinksGamePlayMainView.js.map
