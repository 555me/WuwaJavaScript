"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightMainView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    MotorFightLevelListPanel_1 = require("./Item/MotorFightLevelListPanel");
class MotorFightMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mcg = void 0, this.ScrollView = void 0, this.lqe = void 0, this.iPu = void 0,
            this.bcg = void 0, this.Rcg = void 0, this.s6e = void 0, this.aMg = () =>
            new MotorFightLevelListPanel_1.MotorFightLevelListPanel, this.AMo = () => {
                this.CloseMe()
            }, this.QEu = () => {
                UiManager_1.UiManager.OpenView("MotorFightHandBookView", this.mcg)
            }, this.Lcg = () => {
                UiManager_1.UiManager.OpenView("MotorFightTalentTreeView", this.mcg)
            }, this.wcg = () => {
                UiManager_1.UiManager.OpenView("MotorFightRankView", this.mcg)
            }, this.g6e = () => {
                UiManager_1.UiManager.OpenView("MotorFightRewardView", this.mcg)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIItem],
            [5, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController
            .IsNeedShowMotorFightMainView = !1, await ActivityControllerHolder_1.ActivityControllerHolder
            .MotorFightController.RequestLastSavedLevelData(), this.mcg = this.OpenParam, this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.AMo), this
            .ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1),
                this.aMg, void 0, !0);
        var t = this.mcg.GetLevelTreeList();
        await this.ScrollView.RefreshByDataAsync(t, !0);
        let i = t.findIndex(t => {
            for (const i of t)
                if (!i.IsFinished) return !0;
            return !1
        });
        i = -1 === i ? t.length - 1 : i, this.ScrollView.LateScrollTo(this.ScrollView.GetItemByIndex(i), () => {
                var t = this.ScrollView?.GetScrollItemByIndex(i);
                t && (t = t.GetLevelNavigationItem()) && ControllerHolder_1.ControllerHolder
                    .UiNavigationNewController.SetNavigationFocusForView(t, !0)
            }), this.iPu = new ButtonItem_1.ButtonItem(this.GetItem(3)), this.iPu.SetFunction(this.QEu), this
            .bcg = new ButtonItem_1.ButtonItem(this.GetItem(4)), this.bcg.SetFunction(this.Lcg), this.Rcg =
            new ButtonItem_1.ButtonItem(this.GetItem(6)), this.Rcg.SetFunction(this.wcg), this.s6e =
            new ButtonItem_1.ButtonItem(this.GetItem(5)), this.s6e.SetFunction(this.g6e)
    }
    OnBeforeShow() {
        var t = this.mcg.GetLevelTreeList();
        this.ScrollView?.RefreshByData(t), this.iPu?.SetRedDotVisible(this.mcg.IsHandBookHasRedDot()), this.bcg
            ?.SetRedDotVisible(this.mcg.IsTalentTreeHasRedDot()), this.s6e?.SetRedDotVisible(this.mcg
                .IsTaskHasRedDot()), this.s6e?.SetLocalTextNew("PrefabTextItem_391372407_Text", this.mcg
                .GetFinishedTaskNum(), this.mcg.GetTotalTaskNum()), this.Rcg?.SetUiActive(this.mcg
                .IsEndlessLevelUnlock()), this.Rcg?.SetRedDotVisible(!1), this.GetButton(7)
            ?.RootUIComp.SetUIActive(this.mcg.HasLastSavedLevelData()), this.GetItem(8)
            ?.SetUIActive(!this.mcg.HasLastSavedLevelData()), this.GetItem(9)
            ?.SetUIActive(this.mcg.HasLastSavedLevelData())
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return "sword_first" === t[0] && (t = (this.ScrollView?.GetGenericLayout()
                ?.GetLayoutItemByIndex(0))
            ?.GuideGetLevelItem(0)) ? [t, t] : void 0
    }
}
exports.MotorFightMainView = MotorFightMainView;
//# sourceMappingURL=MotorFightMainView.js.map
