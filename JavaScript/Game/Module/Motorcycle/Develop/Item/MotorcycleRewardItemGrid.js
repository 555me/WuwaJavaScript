"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorcycleRewardItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
LoopScrollSmallItemGrid_1 = require("../../../Common/SmallItemGrid/LoopScrollSmallItemGrid");
class MotorcycleRewardItemGrid extends LoopScrollSmallItemGrid_1.LoopScrollSmallItemGrid
{

    constructor()
    {

        super(...arguments);
        this.Mne = 0;
        this.thl = !0;
        this.ShowReceivedCallBack = void 0
    }
    OnRefresh(e, t, o)
    {

        var r = e[0];
        i = e[1];
        r = (this.Mne = r.ItemId, ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(this.Mne));
        r ? (r = {

            Data: e,
            Type: 4,
            IconPath: r.Icon,
            QualityId: r.QualityId,
            BottomText: 0 < i ? "" + i : "",
            IsReceivedVisible: this.ShowReceivedCallBack?.(e)
        }; this.Apply(r)) : (r = {

            Data: e,
            Type: 4,
            ItemConfigId: this.Mne,
            BottomText: 0 < i ? "" + i : "",
            IsReceivedVisible: this.ShowReceivedCallBack?.(e)
        }; this.Apply(r))
    }
    OnCanExecuteChange()
    {

        return !1
    }
    SetAllowClickBack(e)
    {

        this.thl = e
    }
    OnExtendToggleClicked()
    {

        this.thl && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Mne)
    }
}
exports.MotorcycleRewardItemGrid = MotorcycleRewardItemGrid;
//# sourceMappingURL=MotorcycleRewardItemGrid.js.map
