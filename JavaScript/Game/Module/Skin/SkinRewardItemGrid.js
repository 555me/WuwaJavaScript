"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkinRewardItemGrid = exports.SkinRewardData = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LoopScrollSmallItemGrid_1 = require("../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class SkinRewardData
{

    constructor()
    {

        this.ItemData = void 0;
        this.FinishState = !1
    }
}
exports.SkinRewardData = SkinRewardData;
class SkinRewardItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Mne = 0;
        this.OnClickRecommendSkinButtonCallback = () =>
        {}
    }
    OnRefresh(e, r, t)
    {

        this.Refresh(e)
    }
    Refresh(e)
    {

        var r = e.ItemData;
        t = r[0];
        let o = 0;
        var i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(t.ItemId);
        i = (5 !== i && 0 !== i || (o = r[1]); this.Mne = t.ItemId,
        {

            Data: e,
            Type: 4,
            ItemConfigId: this.Mne,
            IsReceivedVisible: e.FinishState,
            BottomText: 0 < o ? "" + o : ""
        });
        this.Apply(i)
    }
    OnCanExecuteChange()
    {

        return !1
    }
    OnExtendToggleClicked()
    {

        ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Mne, !1);
        this.OnClickRecommendSkinButtonCallback(this.Mne)
    }
}
exports.SkinRewardItemGrid = SkinRewardItemGrid;
//# sourceMappingURL=SkinRewardItemGrid.js.map
