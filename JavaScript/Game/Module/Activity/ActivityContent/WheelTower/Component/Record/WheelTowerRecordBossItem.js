"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordBossItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRecordBossItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    Refresh(e, r, i) {
        var e = e.BossInfo,
            t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(e.WaveConfigId),
            s = StringUtils_1.StringUtils.Format("R{0}", e.Round.toString()),
            t = (this.SetTextureByPath(t.Icon, this.GetTexture(0)), this.GetText(1)
                .ShowTextNew(t.Name), this.GetSprite(2)
                .SetFillAmount(e.HpPercentage / 100), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3),
                    "WheelTower_Record_Progress", e.HpPercentage.toString(), e.LoseHpPercentage.toString()),
                this.GetSprite(4)
                .SetUIActive(e.HpPercentage <= 0), ModelManager_1.ModelManager.WheelTowerModel.EndlessMode);
        this.GetItem(5)
            .SetUIActive(t && 0 < e.Round), this.GetText(6)
            .SetText(s)
    }
}
exports.WheelTowerRecordBossItem = WheelTowerRecordBossItem;
//# sourceMappingURL=WheelTowerRecordBossItem.js.map
