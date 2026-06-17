"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaChooseCardPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    PhantomArenaChooseCardItem_1 = require("./PhantomArenaChooseCardItem"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine");
class PhantomArenaChooseCardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.ViewProxy = void 0, this.SelectedIdSet = new Set, this
            .LimitCount = 0, this.Layout = void 0, this.CurrentSelectId = -1, this.ConfirmFunc = void 0, this
            .sGe = () => {
                var t = new PhantomArenaChooseCardItem_1.PhantomArenaChooseCardItem;
                return t.ClickCallback = this.Ui1, t
            }, this.CG1 = t => {
                t = 1 !== t;
                this.ViewProxy.SetIsMainInVisible(!t), this.ViewProxy.HideCardTips(), this.GetItem(2)
                    .SetUIActive(t)
            }, this.tWt = () => {
                this.Data.ConfirmFunc(Array.from(this.SelectedIdSet))
                    .finally(() => {
                        this.Data.GuideType && this.ViewProxy.GuideManager.TryFinishGuideByType(this.Data
                            .GuideType)
                    })
            }, this.K31 = () => {
                this.cU1()
            }, this.Ui1 = (t, i) => {
                if (this.dU1(t.CardId), !i || !this.Data.GuideType || this.ViewProxy.GuideManager
                    .CheckCanExecuteAndShowFailTips(this.Data.GuideType, t.ConfigId)) {
                    if (i && this.SelectedIdSet.size >= this.LimitCount) {
                        if (1 < this.LimitCount) return void ScrollingTipsController_1.ScrollingTipsController
                            .ShowTipsByTextId("PhantomBattle_1079");
                        this.X31()
                    }
                    this.Y31(t.CardId, i), this.pG1(), this.mGe()
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIExtendToggle],
            [5, UE.UIButtonComponent],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.tWt],
            [4, this.CG1],
            [5, this.K31]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0), this.sGe, this.GetItem(1)
            .GetOwner())
    }
    async OnBeforeShowAsyncImplement() {
        this.ViewProxy.RegisterCantDragReason(0), this.SelectedIdSet.clear(), this.CurrentSelectId = -1,
            await this.Layout.RefreshByDataAsync(this.Data.CardDataList), this.LimitCount = this.Data
            .LimitCount, this.pG1(), this.mGe(), this.ViewProxy.HideCardTips(), this.ViewProxy
            .SetCaptionItemActive(!1), this.ViewProxy.SetInPanelInteractType(1), this.ViewProxy
            .SetIsMainInVisible(!1)
    }
    OnAfterHide() {
        this.GetItem(2)
            .SetUIActive(!0), this.ViewProxy.HideCardTips(), this.ViewProxy.SetCaptionItemActive(!0), this
            .ViewProxy.UnRegisterCantDragReason(0), this.ViewProxy.SetIsMainInVisible(!0), this.ViewProxy
            .SetInPanelInteractType(0)
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomArenaChooseCardPanelShow)
    }
    Y31(t, i) {
        var e = this.Layout.GetLayoutItemByKey(t);
        e && e.SetChooseState(i), i ? this.SelectedIdSet.add(t) : this.SelectedIdSet.delete(t)
    }
    X31() {
        var t;
        this.SelectedIdSet.size <= 0 || (t = this.SelectedIdSet.values()
            .next()
            .value) && (this.Y31(t, !1), this.KBt(t))
    }
    dU1(t) {
        var i;
        this.CurrentSelectId !== t && (-1 !== this.CurrentSelectId && this.Layout.GetLayoutItemByKey(this
                .CurrentSelectId)
            ?.SetSelectState(!1), (i = this.Layout.GetLayoutItemByKey(t)) && (i.SetSelectState(!0), this
                .ViewProxy.ShowCardTips(i.Card.Data, !1)), this.CurrentSelectId = t)
    }
    cU1() {
        -1 !== this.CurrentSelectId && (this.Layout.GetLayoutItemByKey(this.CurrentSelectId)
            ?.SetSelectState(!1), this.CurrentSelectId = -1, this.ViewProxy.HideCardTips())
    }
    KBt(t) {
        this.Layout.GetLayoutItemByKey(t)
            ?.Card.SetToggleState(0, !1)
    }
    pG1() {
        this.GetButton(3)
            .SetSelfInteractive(this.SelectedIdSet.size >= this.LimitCount)
    }
    mGe() {
        var t = this.GetText(6);
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "PhantomBattle_1124", this.SelectedIdSet.size, this.LimitCount)
    }
    RegisterViewProxy(t) {
        this.ViewProxy = t
    }
    SetChooseCardData(t) {
        this.Data = t
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (!(t.length <= 0) && "BattleCardChooseById" === t[0]) {
            var i = Number(t[1]);
            for (const s of this.Layout.GetLayoutItemList())
                if (s.Card.Data.ConfigId === i) {
                    var e = s.Card.GetRootItem();
                    if (e) return [e, e]
                }
        }
    }
}
exports.PhantomArenaChooseCardPanel = PhantomArenaChooseCardPanel;
//# sourceMappingURL=PhantomArenaChooseCardPanel.js.map
