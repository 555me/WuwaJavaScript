"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoOrderItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RacingBetsDangoOrderItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture]
        ]
    }
    Refresh(e) {
        var r = DangoManager_1.DangoManager.GetDangoData(e.Kz_);
        const a = this.GetTexture(0);
        this.SetTextureShowUntilLoaded(r.Icon, a, () => {
            a.SetSizeFromTexture()
        });
        r = ConfigManager_1.ConfigManager.DangoConfig.GetDiceById(e.pJ_);
        this.SetTextureShowUntilLoaded(r.RollDiceBackgroundIcon, this.GetTexture(1), () => {
            a.SetSizeFromTexture()
        })
    }
}
exports.RacingBetsDangoOrderItem = RacingBetsDangoOrderItem;
//# sourceMappingURL=RacingBetsDangoOrderItem.js.map
