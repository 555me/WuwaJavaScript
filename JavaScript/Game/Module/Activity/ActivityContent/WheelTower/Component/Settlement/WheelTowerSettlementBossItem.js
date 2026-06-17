"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementBossItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerSettlementBossItem extends GridProxyAbstract_1.GridProxyAbstract {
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
    Refresh(t, e, r) {
        var i = t.BossInfo,
            t = t.ShowBossRound ?? !1,
            s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(i.WaveConfigId),
            o = StringUtils_1.StringUtils.Format("{0}%", i.HpPercentage.toString()),
            n = StringUtils_1.StringUtils.Format("R{0}", i.Round.toString()),
            a = this.GetTexture(0);
        this.SetTextureByPath(s.Icon, this.GetTexture(0)), a?.SetChangeColor(i.HpPercentage <= 0, a
            .changeColor), this.GetText(1)
            .ShowTextNew(s.Name), this.GetSprite(2)
            .SetFillAmount(i.HpPercentage / 100), this.GetText(3)
            .SetText(o), this.GetSprite(4)
            .SetUIActive(i.HpPercentage <= 0), this.GetItem(5)
            .SetUIActive(t && 0 < i.Round), this.GetText(6)
            .SetText(n)
    }
}
exports.WheelTowerSettlementBossItem = WheelTowerSettlementBossItem;
//# sourceMappingURL=WheelTowerSettlementBossItem.js.map
