"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InstanceDungeonTimeCountAndCostItem = void 0;
const ue_1 = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class InstanceDungeonTimeCountAndCostItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, ue_1.UITexture],
            [1, ue_1.UIText],
            [2, ue_1.UIText]
        ]
    }
    RefreshItem(e, n) {
        var n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(n)
            .RewardId,
            n = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardConfig(n)
            ?.SharedId,
            n = (n && (a = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeShareConfig(n), n =
                    ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(n), 0 == (n =
                        0 <= (n = (a = a.MaxCount) - n) ? n : 0) ? LguiUtil_1.LguiUtil.SetLocalTextNew(this
                        .GetText(1), "InstanceCanRewardTimesDepleted", n, a) : LguiUtil_1.LguiUtil
                    .SetLocalTextNew(this.GetText(1), "InstanceCanRewardTimes", n + "/" + a)), e[0]?.ItemId ===
                ItemDefines_1.EItemId.Power && !ModelManager_1.ModelManager.PowerModel.IsPowerEnough(e[1])),
            a = this.GetText(2);
        a?.SetText("x" + e[1]), a?.SetChangeColor(n, a.changeColor), this.SetItemIcon(this.GetTexture(0), e[0]
            ?.ItemId)
    }
}
exports.InstanceDungeonTimeCountAndCostItem = InstanceDungeonTimeCountAndCostItem;
//# sourceMappingURL=InstanceDungeonTimeCountAndCostItem.js.map
