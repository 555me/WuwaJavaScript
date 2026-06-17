"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CollectCardDetailTabItem = exports.CollectCardDetailView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    DeckBuilderCardOutlookUnlockPanel_1 = require("../DeckBuilder/DeckBuilderCardOutlookUnlockPanel"),
    CollectCardDetailPanel_1 = require("./CollectCardDetailPanel");
class CollectCardDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.nY1 = -1, this.LOe = 0, this.ctu = -1, this.vua = -1, this.ypt = [], this
            .cs1 = void 0, this.dgu = void 0, this.lqe = void 0, this.B7t = void 0, this.Vnu = void 0, this
            .Hwn = () => {
                var t = new CollectCardDetailTabItem;
                return t.CallbackOnClick = this.l6c, t
            }, this.l6c = t => {
                0 <= this.vua && this.dtu(this.vua, !1), this.vua = t, this.B7t.SelectGridProxy(t), this.dtu(
                    this.vua, !0)
            }, this.qLn = () => {
                var t = (this.ctu - 1 + this.ypt.length) % this.ypt.length;
                this.ctu = t, this.nY1 = this.ypt[this.ctu].CardId, this.mtu(), this.SPu()
            }, this.GLn = () => {
                var t = (this.ctu + 1) % this.ypt.length;
                this.ctu = t, this.nY1 = this.ypt[this.ctu].CardId, this.mtu(), this.SPu()
            }, this.I5t = () => {
                this.CloseMe(this.Vgu)
            }, this.Vgu = t => {
                this.Vnu && this.Vnu(this.nY1)
            }, this.ftu = t => {
                t === this.nY1 && (this.mtu(), this.SPu())
            }, this.mgu = t => {
                t === this.nY1 && (this.mtu(), this.SPu())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.qLn],
            [3, this.GLn]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam,
            t = (this.nY1 = t.CardId ?? -1, this.LOe = t.ActivityId, this.Vnu = t.CallbackOnClose, this.ypt =
                ModelManager_1.ModelManager.PhantomArenaModel.GetCollectCardDataList(this.LOe), this.ctu = this
                .ypt.findIndex(t => t.CardId === this.nY1), this.B7t = new GenericLayout_1.GenericLayout(this
                    .GetLayoutBase(0), this.Hwn), ModelManager_1.ModelManager.PhantomArenaModel
                .GetDetailViewTabDataList()),
            i = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(this.I5t), this
                .cs1 = new CollectCardDetailPanel_1.CollectCardDetailPanel, ModelManager_1.ModelManager
                .PhantomArenaModel.IsNewPhantomArenaActivity(this.LOe)),
            e = (this.cs1.IsNewPhantomArenaActivity = i) ? "UiItem_CardDetailNew" : "UiItem_CardDetail",
            i = (this.dgu = new DeckBuilderCardOutlookUnlockPanel_1.DeckBuilderCardOutlookUnlockPanel, this
                .GetItem(5)
                ?.SetUIActive(!i), await Promise.all([this.B7t.RefreshByDataAsync(t), this.cs1
                    .CreateByResourceIdAsync(e, this.GetItem(4)), this.dgu.CreateByResourceIdAsync(
                        "UiItem_CardLevelUp", this.GetItem(4)), this.lqe.CreateThenShowByActorAsync(this
                        .GetItem(1)
                        .GetOwner())
                ]), ModelManager_1.ModelManager.PhantomArenaModel.GetDustItemId(this.LOe));
        await this.lqe.SetCurrencyItemList([i])
    }
    OnStart() {
        this.ypt.length <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 75, "获取卡牌图鉴数据错误"), (
                this.nY1 < 0 || this.ctu < 0) && (this.ctu = 0, this.nY1 = this.ypt[0].CardId), this.mtu(), this
            .vua = 0, this.B7t.SelectGridProxyByKey(this.vua, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.ftu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this.mgu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.ftu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this.mgu)
    }
    mtu() {
        this.cs1?.Refresh(this.nY1);
        var t = {
            CardId: this.nY1
        };
        this.dgu?.Refresh(t)
    }
    SPu() {
        (0 === this.vua ? this.cs1 : this.dgu)
        ?.PlaySwitchSequence()
    }
    dtu(t, i) {
        0 === t ? (this.cs1?.SetActive(i), i && this.cs1?.PlayShowSequence()) : (this.dgu?.SetActive(i), i &&
            this.dgu?.PlayShowSequence())
    }
}
exports.CollectCardDetailView = CollectCardDetailView;
class CollectCardDetailTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.CallbackOnClick = void 0, this.jA1 = t => {
            1 === t && this.CallbackOnClick?.(this.Pe.Index)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.jA1]
        ]
    }
    Refresh(t) {
        this.Pe = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.NameId)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleState(0, t)
    }
    GetKey(t, i) {
        return t.Index
    }
}
exports.CollectCardDetailTabItem = CollectCardDetailTabItem;
//# sourceMappingURL=CollectCardDetailView.js.map
