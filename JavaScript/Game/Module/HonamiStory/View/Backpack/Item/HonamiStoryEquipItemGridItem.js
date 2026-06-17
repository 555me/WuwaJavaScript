"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryEquipItemGridItem = void 0;
const ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    HonamiStoryItemGridItem_1 = require("./HonamiStoryItemGridItem");
class HonamiStoryEquipItemGridItem extends HonamiStoryItemGridItem_1.HonamiStoryItemGridItem {
    constructor() {
        super(...arguments), this.g1m = void 0
    }
    RefreshLogicData() {
        this.SetLockItemEnable(this.ItemData.IsLock(), !1);
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        this.SetReplaceEnable(3 === e)
    }
    ExecuteDoubleClickLogic() {
        var e = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 2 : 1;
        ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.ItemData, 4, e) || (void 0 ===
            UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView") ? ModelManager_1.ModelManager
            .HonamiStoryModel.SetItemIntoBag(this.ItemData, 4, 3) : ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_NoEnoughSpace"))
    }
    DoLogicStateFunc(e) {
        var r, i;
        3 === e ? (r = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic(), i = this.ItemData
                .GetPosition(), r.DoTipsWithPluginsInstead(i, this.ItemData), this.CancelToggleSelect()) : 1 !==
            e && 2 !== e || (e = (i = (r = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic())
                    .TipsItem)
                .GetItemDataOut(), r?.CloseTips(), this.ItemData === e && i.SetItemDataOut(e), this
                .OnClickedToggle())
    }
    SetReplaceEnable(e) {
        this.g1m?.SetUiActive(e), e && !this.g1m && (this.g1m = new UiPanelBase_1.UiPanelBase, this.g1m
            .CreateThenShowByResourceIdAsync("SprChange", this.RootItem)
            .then(() => {
                var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                this.g1m?.SetUiActive(3 === e)
            }))
    }
}
exports.HonamiStoryEquipItemGridItem = HonamiStoryEquipItemGridItem;
//# sourceMappingURL=HonamiStoryEquipItemGridItem.js.map
