"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeckBuilderCardDetailTip = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    CardDetailEntryDescLayoutItem_1 = require("../../Common/CardDetail/CardDetailEntryDescLayoutItem"),
    CardDetailItem_1 = require("../../Common/CardDetail/CardDetailItem");
class DeckBuilderCardDetailTip extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DetailItem = void 0, this.EntryDescLayoutItem = void 0, this.TDe = void 0,
            this.IsEntryShow = !1, this.IsMouseInSlotItem = !1, this.Bgf = () => {
                !this.RootItem || this.IsMouseInSlotItem ? this.RemoveTimer() : LguiEventSystemManager_1
                    .LguiEventSystemManager.GetPointerEventData(0, !0)
                    .enterComponentStack.Contains(this.RootItem) || (this.SetUiActive(!1), this.RemoveTimer())
            }, this.cgu = () => {
                this.IsEntryShow = !this.IsEntryShow, this.RefreshEntryShowState()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UILayoutBase],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.cgu]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.InitDetailsItem()]), this.IsEntryShow = !1, this.RefreshEntryShowState()
    }
    async InitDetailsItem() {
        this.DetailItem = new CardDetailItem_1.CardDetailItem, await this.DetailItem.CreateThenShowByActorAsync(
            this.GetItem(2)
            .GetOwner())
    }
    OnStart() {
        this.GetButton(6)
            ?.RootUIComp.SetUIActive(!1), this.EntryDescLayoutItem = new CardDetailEntryDescLayoutItem_1
            .CardDetailEntryDescLayoutItem(this.GetLayoutBase(3), this.GetItem(4)), this.GetItem(1)
            .SetHierarchyIndex(0), this.RootItem?.SetRaycastTarget(!0)
    }
    OnBeforeHide() {
        this.RemoveTimer()
    }
    AddTimer() {
        this.RemoveTimer(), this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() => {
            this.Bgf()
        }, 100)
    }
    RemoveTimer() {
        void 0 !== this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    RefreshCard(e, t) {
        t = ModelManager_1.ModelManager.PhantomArenaModel.GetDetailViewDetailItemData(e, t), this.DetailItem
            .Refresh(t), t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        this.EntryDescLayoutItem.RefreshByCardConfig(t), this.IsEntryShow = !1, this.RefreshEntryShowState()
    }
    RefreshEntryShowState() {
        this.GetItem(1)
            .SetUIActive(this.IsEntryShow)
    }
}
exports.DeckBuilderCardDetailTip = DeckBuilderCardDetailTip;
//# sourceMappingURL=DeckBuilderCardDetailTip.js.map
