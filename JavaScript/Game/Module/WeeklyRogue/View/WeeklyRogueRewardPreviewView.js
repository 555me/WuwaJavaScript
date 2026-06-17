"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRewardPreviewView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout");
class WeeklyRogueRewardPreviewView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ItemLayout = void 0, this.emu = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.ItemLayout = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.emu);
        var e = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityDataNew;
        e && this.ItemLayout.RefreshByData(ConfigManager_1.ConfigManager.ExchangeRewardConfig
            .GetExchangeRewardPreviewRewardList(e.GetCycleConfig()
                .BlackFlowerAward, e.WorldLevel))
    }
}
exports.WeeklyRogueRewardPreviewView = WeeklyRogueRewardPreviewView;
//# sourceMappingURL=WeeklyRogueRewardPreviewView.js.map
