"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryWorldRewardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class AnniversaryWorldRewardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.NTt = () => {}, this.eTt = () => {
            this.Pe && this.NTt(this.Pe.CfgId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    Refresh(e, r, i) {
        var t;
        e && (this.Pe = e, t = 2 === (e = this.Pe?.State ?? 0), this.GetTexture(3)
                ?.SetUIActive(t), this.GetTexture(3)
                ?.SetChangeColor(!t), this.GetItem(4)
                ?.SetUIActive(t), this.GetItem(6)
                ?.SetUIActive(1 === e), this.qvi(e), t = ConfigManager_1.ConfigManager.AnniversaryActivityConfig
                .GetWorldProgressCurveById(this.Pe?.CfgId)) && this.GetText(5)
            ?.SetText(t.Percent / 100 + "%")
    }
    qvi(e) {
        let r = void 0;
        switch (e) {
            case 0:
                r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "T_AnniversaryCelebrationRewardBgNor");
                break;
            case 1:
                r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "T_AnniversaryCelebrationRewardGetTips");
                break;
            case 2:
                r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "T_AnniversaaryCelebrationRewardBgFinished")
        }
        r && this.TrySetTextureByPath(r, this.GetTexture(1))
    }
}
exports.AnniversaryWorldRewardItem = AnniversaryWorldRewardItem;
//# sourceMappingURL=AnniversaryWorldRewardItem.js.map
