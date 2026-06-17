"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDiscardCardPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    PhantomArenaDiscardCardItem_1 = require("./PhantomArenaDiscardCardItem");
class PhantomArenaDiscardCardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ViewProxy = void 0, this.Scroll = void 0, this.SelectedIdSet = new Set, this
            .Data = void 0, this.CurrentSelectId = -1, this.sGe = () => {
                var t = new PhantomArenaDiscardCardItem_1.PhantomArenaDiscardCardItem;
                return t.ClickCallback = this.Ui1, t
            }, this.CG1 = t => {
                t = 1 !== t;
                this.ViewProxy.SetIsMainInVisible(!t), this.ViewProxy.HideCardTips(), this.GetItem(3)
                    .SetUIActive(t)
            }, this.tWt = () => {
                this.Data.ConfirmFunc(Array.from(this.SelectedIdSet))
                    .finally(() => {
                        this.Data.GuideType && this.ViewProxy.GuideManager.TryFinishGuideByType(this.Data
                            .GuideType)
                    })
            }, this.z31 = () => {
                this.ViewProxy.HideCardTips()
            }, this.Ui1 = (t, i) => {
                var e = t.CardId;
                if (this.dU1(e), !i || !this.Data.GuideType || this.ViewProxy.GuideManager
                    .CheckCanExecuteAndShowFailTips(this.Data.GuideType, t.ConfigId)) {
                    if (i && this.SelectedIdSet.size >= this.Data.LimitCount) {
                        if (1 < this.Data.LimitCount) return void ScrollingTipsController_1
                            .ScrollingTipsController.ShowTipsByTextId(this.Data.SelectedTips);
                        this.X31()
                    }
                    this.Y31(e, i), this.mGe(), this.pG1()
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIExtendToggle],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.CG1],
            [5, this.tWt],
            [6, this.z31]
        ]
    }
    OnStart() {
        this.Scroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this
            .sGe, this.GetItem(2)
            .GetOwner())
    }
    OnAfterShow() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomArenaChooseCardPanelShow)
    }
    async OnBeforeShowAsyncImplement() {
        this.ViewProxy.RegisterCantDragReason(1), this.SelectedIdSet.clear(), await this.Scroll
            .RefreshByDataAsync(this.Data.CardDataList), this.mGe(), this.YBf(), this.pG1(), this.ViewProxy
            .HideCardTips(), this.ViewProxy.SetCaptionItemActive(!1), this.ViewProxy.SetInPanelInteractType(2),
            this.ViewProxy.SetIsMainInVisible(!1)
    }
    OnAfterHide() {
        this.GetItem(3)
            .SetUIActive(!0), this.ViewProxy.HideCardTips(), this.ViewProxy.SetCaptionItemActive(!0), this
            .ViewProxy.UnRegisterCantDragReason(1), this.ViewProxy.SetIsMainInVisible(!0), this.ViewProxy
            .SetInPanelInteractType(0)
    }
    Y31(t, i) {
        var e = this.Scroll.GetScrollItemByKey(t);
        e && e.SetChooseState(i), i ? this.SelectedIdSet.add(t) : this.SelectedIdSet.delete(t)
    }
    X31() {
        var t;
        this.SelectedIdSet.size <= 0 || (t = this.SelectedIdSet.values()
            .next()
            .value) && (this.Y31(t, !1), this.KBt(t))
    }
    KBt(t) {
        this.Scroll.GetScrollItemByKey(t)
            ?.Card.SetToggleState(0, !1)
    }
    dU1(t) {
        var i;
        this.CurrentSelectId !== t && (-1 !== this.CurrentSelectId && this.Scroll.GetScrollItemByKey(this
                .CurrentSelectId)
            ?.SetSelectState(!1), (i = this.Scroll.GetScrollItemByKey(t)) && (i.SetSelectState(!0), this
                .ViewProxy.ShowCardTips(i.Card.Data, !1)), this.CurrentSelectId = t)
    }
    mGe() {
        this.GetText(0)
            .SetText(this.SelectedIdSet.size + "/" + this.Data.LimitCount)
    }
    YBf() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), this.Data.TitleTips)
    }
    pG1() {
        this.GetButton(5)
            .SetSelfInteractive(this.SelectedIdSet.size >= this.Data.LimitCount)
    }
    RegisterViewProxy(t) {
        this.ViewProxy = t
    }
    SetDiscardCardData(t) {
        this.Data = t
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (!(t.length <= 0) && "BattleCardDiscardById" === t[0]) {
            var i = Number(t[1]);
            for (const s of this.Scroll.GetScrollItemList())
                if (s.Card.Data.ConfigId === i) {
                    var e = s.Card.GetRootItem();
                    if (e) return [e, e]
                }
        }
    }
}
exports.PhantomArenaDiscardCardPanel = PhantomArenaDiscardCardPanel;
//# sourceMappingURL=PhantomArenaDiscardCardPanel.js.map
