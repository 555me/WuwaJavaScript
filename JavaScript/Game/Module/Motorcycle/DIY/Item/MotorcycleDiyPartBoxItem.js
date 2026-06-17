"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyPartBoxItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyPartBoxItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.kqe = () => {
            if (this.Pe && -1 !== this.Pe.Index) switch (this.Pe.PartType) {
                case 1:
                    this.PCf(this.Pe.Index);
                    break;
                case 2:
                    this.ACf(this.Pe.Index)
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(i, t, e) {
        i && (this.GetItem(4)
            .SetUIActive(!1), this.Pe = i, 1 === this.Pe.PartType) && this.jPf()
    }
    jPf() {
        var i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(this.Pe.Index + 1),
            t = 0 === this.Pe.PartId;
        this.SetTextureByPath(i.Icon, this.GetTexture(3)), this.GetSprite(5)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(t), this.GetTexture(1)
            .SetUIActive(!t), t || (i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(this
                .Pe.Index + 1)) && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(i),
                i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(t.QualityId), this
                .GetSprite(5)
                .SetUIActive(!0), this.SetSpriteByPath(i.Path, this.GetSprite(5), !1), this.SetTextureByPath(t
                    .StickerIconPath, this.GetTexture(1)))
    }
    PCf(i) {
        ModelManager_1.ModelManager.MotorcycleDiyModel.SetJumpStickerIndex(i), UiManager_1.UiManager.OpenView(
                "MotorcycleDiyRootView"), this.GetExtendToggle(0)
            .SetToggleState(0)
    }
    ACf(i) {}
}
exports.MotorcycleDiyPartBoxItem = MotorcycleDiyPartBoxItem;
//# sourceMappingURL=MotorcycleDiyPartBoxItem.js.map
