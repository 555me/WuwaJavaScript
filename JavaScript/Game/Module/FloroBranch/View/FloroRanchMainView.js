"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine");
class FloroRanchMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.fs1 = void 0, this.Zmu = void 0, this.HOu = void 0, this
            .iPu = void 0, this.rPu = void 0, this.TDe = void 0, this.pct = !1, this.$Ou = () => {
                this.bNe()
            }, this.JSi = () => {
                this.RefreshView()
            }, this.efu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchLimitRewardView")
            }, this.tfu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchPermanentRewardView")
            }, this.WEu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchSkillView", {
                    CanSelect: !1,
                    ActivityDataType: 0
                })
            }, this.QEu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchHandBookView")
            }, this.KEu = () => {
                UiManager_1.UiManager.OpenView("FloroRanchTechnologyView")
            }, this.XEu = () => {
                if (ModelManager_1.ModelManager.GameModeModel.IsMulti) ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("Farm_ConnectBan");
                else if (this.CNe.HasUnFinishedSubIns()) {
                    const n = this.CNe.GetUnFinishedSubDungeonData();
                    var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(334),
                        i = this.CNe.GetFloroRanchDungeonData(n.InstanceId),
                        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.GetDungeonName()),
                        t = n.Difficulty,
                        t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(FloroRanchDefine_1
                            .floroRanchDifficultyTextId[t]),
                        s = this.CNe.GetSavedStage();
                    e.SetTextArgs(i, t, s.toString()), e.IsEscViewTriggerCallBack = !1, e.FunctionMap.set(1,
                    () => {
                            this.pct || (this.pct = !0, FloroRanchController_1.FloroRanchController
                                .SendFloroRanchAbandonArchiveRequest(this.CNe.Id, n.Id, () => {
                                    this.pct = !1, UiManager_1.UiManager.OpenView(
                                        "FloroRanchDungeonSelectView")
                                }))
                        }), e.FunctionMap.set(2, () => {
                        this.pct || (this.pct = !0, FloroRanchController_1.FloroRanchController
                            .SendFloroRanchStartPlayRequest(this.CNe.Id, n.Id, void 0, void 0,
                        () => {
                                this.pct = !1
                            }))
                    }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
                } else UiManager_1.UiManager.OpenView("FloroRanchDungeonSelectView")
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [8, UE.UIItem],
            [7, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.XEu]
        ]
    }
    OnStart() {
        new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.AMo), this.CNe = ModelManager_1.ModelManager.FloroRanchModel
            .GetActivityData(), this.fs1 = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.fs1.SetFunction(
                this.efu), this.GetItem(1)
            ?.SetUIActive(this.CNe.IsInLimitTime()), this.Zmu = new ButtonItem_1.ButtonItem(this.GetItem(2)),
            this.Zmu.SetFunction(this.tfu), this.HOu = new ButtonItem_1.ButtonItem(this.GetItem(3)), this.HOu
            .SetFunction(this.WEu), this.iPu = new ButtonItem_1.ButtonItem(this.GetItem(4)), this.iPu
            .SetFunction(this.QEu), this.rPu = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.rPu
            .SetFunction(this.KEu)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FloroRanchDataRedDot, this.$Ou), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.FloroRanchSettlement, this.JSi), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FloroRanchDataRedDot, this.$Ou), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.FloroRanchSettlement, this.JSi), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.JSi)
    }
    OnBeforeShow() {
        this.RefreshView(), this.sSt(), this.bNe(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.sSt()
        }, 1e3)
    }
    bNe() {
        var e = this.CNe.IsSkillHasRedDot(),
            e = (this.HOu?.SetRedDotVisible(e), this.iPu?.SetRedDotVisible(this.CNe.IsHandBookHasRedDot()), this
                .CNe.GetTechnologyProgress());
        this.rPu?.SetText(e), this.rPu?.SetRedDotVisible(this.CNe.HasAnyTechPointCanUnlock())
    }
    RefreshView() {
        var e = this.CNe.GetPermanentRewardProgress(),
            e = (this.Zmu?.SetText(e), this.Zmu?.SetRedDotVisible(this.CNe.IsPermanentTaskHasRedDot()), this.fs1
                ?.SetRedDotVisible(this.CNe.IsLimitTaskHasRedDot()), this.CNe.GetHandBookProgress()),
            e = (this.iPu?.SetText(e), this.GetItem(9)
                ?.SetUIActive(this.CNe.IsDungeonHasRedDot()), this.CNe.HasUnFinishedSubIns()),
            i = e ? "Farm_ContinueGame" : "Farm_NewGame";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), i), this.GetItem(8)
            ?.SetUIActive(e)
    }
    sSt() {
        !this.CNe.IsInLimitTime() && this.TDe && (this.GetItem(1)
            ?.SetUIActive(this.CNe.IsInLimitTime()), TimerSystem_1.GameplayTimerSystem.Remove(this.TDe),
            this.TDe = void 0);
        var e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe
            .GetLimitTimeActivityEndTime(), "{0}");
        this.fs1?.SetText(e)
    }
    OnBeforeHide() {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0), this.pct = !1
    }
}
exports.FloroRanchMainView = FloroRanchMainView;
//# sourceMappingURL=FloroRanchMainView.js.map
