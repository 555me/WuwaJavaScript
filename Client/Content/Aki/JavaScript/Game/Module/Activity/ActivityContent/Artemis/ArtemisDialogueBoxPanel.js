"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisDialogueBoxPanel = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    ArtemisDialogueParentItem_1 = require("./ArtemisDialogueParentItem");
class ArtemisDialogueBoxPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Uzm = void 0, this.s4e = void 0, this.xzm = !1, this.Y_c = void 0, this.O8f = !1, this.UiScrollView = void 0, this.W2e = () => {
            var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return e.ShowReceivedCallBack = () => this.xzm, e
        }, this.DelayScrollToBotttom = () => {
            this.Y_c = TimerSystem_1.GameplayTimerSystem.Delay(() => {
                var e = this.O8f ? this.Uzm?.GetFirstItem() : this.Uzm?.GetLastItem();
                e && (this.UiScrollView?.StopMovement(), this.UiScrollView.ScrollTo(e))
            }, 100)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIScrollbarComponent]
        ]
    }
    async OnBeforeStartAsync() {
        this.Uzm = new ArtemisDialogueParentItem_1.ArtemisDialogueParentItem;
        var e = this.GetVerticalLayout(1).GetOwner();
        await this.Uzm.CreateThenShowByActorAsync(e), this.Uzm.WaitCallback = this.DelayScrollToBotttom
    }
    OnStart() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.W2e), this.UiScrollView = this.GetScrollViewWithScrollbar(0)
    }
    OnBeforeDestroy() {
        this.Y_c?.Valid() && (this.Y_c.Remove(), this.Y_c = void 0)
    }
    SetShowRewardItems(e) {
        this.GetItem(2)?.SetUIActive(e)
    }
    SetRewardItems(e, t) {
        this.xzm = t, this.s4e?.SetActive(0 !== e?.length), 0 !== e?.length && this.s4e?.RefreshByData(e)
    }
    ShowDialogue(e, t, i) {
        this.Uzm?.RefreshChatUiItem(e, t, i)
    }
    ScrollToTop(e) {
        this.O8f = e
    }
    PlayFixDoneSequence() {
        this.Uzm?.LeftPlayFixDoneLevelSequence()
    }
}
exports.ArtemisDialogueBoxPanel = ArtemisDialogueBoxPanel;
//# sourceMappingURL=ArtemisDialogueBoxPanel.js.map