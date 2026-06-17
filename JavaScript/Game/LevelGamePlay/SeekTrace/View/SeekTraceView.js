"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SeekTraceView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ConfirmBoxDefine_1 = require("../../../Module/ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../../Module/ScrollingTips/ScrollingTipsController"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    SeekTraceDefine_1 = require("../SeekTraceDefine"),
    SeekTraceClawItem_1 = require("./SeekTraceClawItem"),
    SeekTraceContentPanel_1 = require("./SeekTraceContentPanel"),
    SeekTraceJoystickInput_1 = require("./SeekTraceJoystickInput");
class SeekTraceView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Abu = void 0, this.Oid = void 0, this.ydd = !1, this.$pt =
            void 0, this.Jna = void 0, this.Sdd = void 0, this.$dd = void 0, this.bId = !1, this.v6e = () => {
                this.bId && this.CloseMe()
            }, this.lqt = () => {
                this.Abu?.OnInputControllerChange()
            }, this._cr = e => {
                "Reset" === e ? (this.Abu?.SetInteractEnable(!0), this.ydd = !1) : "Success" === e && (!
                    ModelManager_1.ModelManager.SeekTraceModel.RemainUiAfterCompletion || ModelManager_1
                    .ModelManager.LineCrossModel.CurrentChallengeFinishState ? this.CloseMe() :
                    ModelManager_1.ModelManager.SeekTraceModel.RemainUiAfterCompletion && !ModelManager_1
                    .ModelManager.LineCrossModel.CurrentChallengeFinishState && (this.bId = !0),
                    ModelManager_1.ModelManager.LineCrossModel.CurrentChallengeFinishState &&
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "LineCross_Challenge_Pass"), e = ModelManager_1.ModelManager.SeekTraceModel
                    .CurrentInteractEntityId, (e = EntitySystem_1.EntitySystem.Get(e)) && e.Active ||
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "Gameplay_Locked"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27,
                        "已完成寻迹", ["WaitRewardViewClose", this.bId]), ControllerHolder_1.ControllerHolder
                    .SeekTraceController.FinishSeekTrace())
            }, this.jtu = () => {
                ModelManager_1.ModelManager.SeekTraceModel.IsGameFinish || this.tnd("CrossLine_Reset_Tips")
            }, this.lPe = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(367);
                e.FunctionMap.set(2, () => {
                    this.CloseMe(), ControllerHolder_1.ControllerHolder.SeekTraceController
                        .FinishSeekTrace()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.GIl = () => {
                this.GetItem(0)
                    .SetUIActive(!1), this.GetButton(3)
                    .RootUIComp.SetUIActive(!1)
            }, this.god = () => {
                this.GetItem(0)
                    .SetUIActive(!0), this.GetButton(3)
                    .RootUIComp.SetUIActive(!0);
                var e = ModelManager_1.ModelManager.SeekTraceModel;
                this.ind(), e.IsGameFinish && (e.GameFinishResult ? (this.$pt.PlaySequencePurely("Success"),
                    this.Abu.OnSeekTraceSucceed()) : this.tnd("CrossLine_Fail_Tips"))
            }, this.Mdd = e => {
                this.GetText(2)
                    .SetText(e.toString())
            }, this.Edd = () => {
                this.Jna && (this.Jna.Kill(), this.Jna.OnCompleteCallBack.Unbind(), this.Jna = void 0), (0,
                    puerts_1.releaseManualReleaseDelegate)(this.Mdd)
            }, this.Wdd = (e, t) => {
                this.$dd?.MoveAxisInput(e, t)
            }, this.Qdd = (e, t) => {
                this.$dd?.MoveActionInput(e, t)
            }, this.Kdd = () => {
                this.Abu?.GamePadSelectItem()
            }, this.Xdd = () => {
                this.Abu?.GamePadResetItem()
            }, this.Hdd = e => {
                let t = 0,
                    i = 0;
                switch (e) {
                    case 1:
                        i = -1;
                        break;
                    case 2:
                        i = 1;
                        break;
                    case 3:
                        t = -1;
                        break;
                    case 4:
                        t = 1
                }
                this.Abu?.GamePadMovePosition(t, i)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.jtu]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCloseRewardView, this.v6e), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SeekTraceMoveActionInput, this.Qdd), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SeekTraceMoveAxisInput, this.Wdd), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SeekTraceSelectItemInput, this.Kdd), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.SeekTraceResetItemInput, this.Xdd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCloseRewardView, this.v6e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SeekTraceMoveActionInput, this.Qdd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SeekTraceMoveAxisInput, this.Wdd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SeekTraceSelectItemInput, this.Kdd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SeekTraceResetItemInput, this.Xdd)
    }
    async OnBeforeStartAsync() {
        var e, t = ModelManager_1.ModelManager.SeekTraceModel,
            i = t.PanelWidth,
            t = t.PanelHeight;
        let s = void 0;
        i === SeekTraceDefine_1.SMALL_CONTNET_SIZE && t === SeekTraceDefine_1.SMALL_CONTNET_SIZE && (s =
            SeekTraceDefine_1.SMALL_CONTENT_KEY), (s = i === SeekTraceDefine_1.BIG_CONTENT_SIZE && t ===
            SeekTraceDefine_1.BIG_CONTENT_SIZE ? SeekTraceDefine_1.BIG_CONTENT_KEY : s) ? (e =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SeekTraceResetCurve"),
            ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat, e => {
                e?.IsValid() && (this.Sdd = e)
            }), this.Abu = new SeekTraceContentPanel_1.SeekTraceContentPanel, await this.Abu
            .CreateThenShowByResourceIdAsync(s, this.GetItem(1)), this.Abu.SetItemCallback(this.GIl, this
                .god), this.Abu.SetInteractEnable(!0), this.lqe = new PopupCaptionItem_1.PopupCaptionItem,
            await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.lqe.SetTitle(""), this.lqe.SetHelpBtnActive(!0), this.lqe
            .SetCloseCallBack(this.lPe), this.Oid = new SeekTraceClawItem_1.SeekTraceClawItem, await this
            .Oid.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48,
            "SeekTrace尺寸不符合规格", ["Width", i], ["Height", t])
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this
                ._cr), this.ind(), this.$dd = new SeekTraceJoystickInput_1.SeekTraceJoystickInput, this.$dd
            ?.RegisterMovePress(this.Hdd)
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, this.Sdd = void 0, ModelManager_1.ModelManager.LineCrossModel
            .CurrentChallengeFinishState = !1
    }
    OnTick(e) {
        this.$dd?.Tick(e), this.Abu?.UpdateKeyBoardSelectFrame()
    }
    tnd(t) {
        if (!this.ydd) {
            this.ydd = !0;
            const i = ModelManager_1.ModelManager.SeekTraceModel.StepLimit;
            ControllerHolder_1.ControllerHolder.SeekTraceController.ResetSeekTrace(() => {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(t), this.$pt
                    .PlaySequencePurely("Reset"), this.Abu?.SetInteractEnable(!1), this.Abu
                ?.ResetView();
                var e = ModelManager_1.ModelManager.SeekTraceModel.StepLimit;
                this.Jna = UE.LTweenBPLibrary.IntTo(GlobalData_1.GlobalData.World, (0, puerts_1
                    .toManualReleaseDelegate)(this.Mdd), i, e, 1), this.Jna && (this.Sdd && (this
                        .Jna.SetEase(28), this.Jna.SetCurveFloat(this.Sdd)), this.Jna
                    .OnCompleteCallBack.Bind(this.Edd))
            })
        }
    }
    ind() {
        this.GetText(2)
            .SetText(ModelManager_1.ModelManager.SeekTraceModel.StepLimit.toString())
    }
}
exports.SeekTraceView = SeekTraceView;
//# sourceMappingURL=SeekTraceView.js.map
