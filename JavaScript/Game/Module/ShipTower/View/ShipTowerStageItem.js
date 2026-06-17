"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTowerStageItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ShipTowerDefine_1 = require("../ShipTowerDefine");
class ShipTowerStageItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ItemDataId = void 0
    }
    async Init(e, i) {
        this.ItemDataId = i, await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UITexture]
        ]
    }
    OnBeforeShow() {
        this.UpdateData()
    }
    UpdateData() {
        var e, i, t, r = ModelManager_1.ModelManager.ShipTowerModel.TowerStageDataMap.get(this.ItemDataId);
        r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ShipTower", 69, "UpdateData", ["", r]), e = r
            .IsUnLocked(), i = r.IsPassed(), t = r.IsCurrent(), this.GetItem(1)
            .SetUIActive(e), this.GetItem(0)
            .SetUIActive(!e), this.GetItem(2)
            .SetUIActive(i), this.GetText(3)
            .SetText(r.OrderIndex.toString()), this.GetText(5)
            .ShowTextNew(r.TitleKey), this.GetSprite(6)
            .SetUIActive(t), i = void 0 !== (e = r.GetStageGradeResIdByScore(r.CurrentScore)), (t = this
                .GetTexture(7))
            ?.SetUIActive(i), i && (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e),
                this.SetTextureByPath(i, t)), e = 0 < r.CurrentScore, (i = this.GetText(4))
            .SetUIActive(e), e) && (t = ShipTowerDefine_1.shipTowerTextKey.ScorePoint, LguiUtil_1.LguiUtil
            .SetLocalTextNew(i, t, r.CurrentScore.toString()))
    }
}
exports.ShipTowerStageItem = ShipTowerStageItem;
//# sourceMappingURL=ShipTowerStageItem.js.map
