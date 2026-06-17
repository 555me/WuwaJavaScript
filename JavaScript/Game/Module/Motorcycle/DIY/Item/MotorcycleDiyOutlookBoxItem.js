"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyOutlookBoxItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyOutlookBoxItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.kqe = () => {
            if (this.Pe && -1 !== this.Pe.JumpIndex) switch (this.Pe.OutlookType) {
                case 1:
                    this.oEg();
                    break;
                case 2:
                    this.Ryf(this.Pe.JumpIndex);
                    break;
                case 3:
                    this.Lyf(this.Pe.JumpIndex)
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
    Refresh(e, i, t) {
        if (e) switch (this.GetItem(4)
            .SetUIActive(!1), this.Pe = e, this.Pe.OutlookType) {
            case 2:
                this.Zkf();
                break;
            case 3:
                this.nEg()
        }
    }
    Zkf() {
        var e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerPartConfig(this.Pe.JumpIndex + 1),
            i = 0 === this.Pe.ItemId;
        this.SetTextureByPath(e.Icon, this.GetTexture(3)), this.GetSprite(5)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(i), this.GetTexture(1)
            .SetUIActive(!i), i || (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedStickerId(this
                .Pe.JumpIndex + 1)) && (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(
                    e), e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(i.QualityId),
                this.GetSprite(5)
                .SetUIActive(!0), this.SetSpriteByPath(e.Path, this.GetSprite(5), !1), this.SetTextureByPath(i
                    .StickerIconPath, this.GetTexture(1)))
    }
    nEg() {
        var e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationPartConfig(this.Pe.JumpIndex +
            1),
            i = 0 === this.Pe.ItemId;
        this.SetTextureByPath(e.Icon, this.GetTexture(3)), this.GetSprite(5)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(i), this.GetTexture(1)
            .SetUIActive(!i), i || (e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedDecorationId(
                this.Pe.JumpIndex + 1)) && (i = ConfigManager_1.ConfigManager.MotorDiyConfig
                .GetMotorDecorationConfig(e), e = ConfigManager_1.ConfigManager.MotorDiyConfig
                .GetMotorQualityConfig(i.QualityId), this.GetSprite(5)
                .SetUIActive(!0), this.SetSpriteByPath(e.Path, this.GetSprite(5), !1), this.SetTextureByPath(i
                    .DecorationsIconPath, this.GetTexture(1)))
    }
    oEg() {
        UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", {
            OpenTabView: "MotorcycleDiyFrameTabView",
            IsNeedResetMotor: !0
        })
    }
    Ryf(e) {
        e = {
            OpenTabView: "MotorcycleDiyStickerTabView",
            PartTabIndex: e + 1,
            IsNeedResetMotor: !0
        };
        UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", e), this.GetExtendToggle(0)
            .SetToggleState(0)
    }
    Lyf(e) {
        e = {
            OpenTabView: "MotorcycleDiyDecorationTabView",
            PartTabIndex: e + 1,
            IsNeedResetMotor: !0
        };
        UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", e), this.GetExtendToggle(0)
            .SetToggleState(0)
    }
}
exports.MotorcycleDiyOutlookBoxItem = MotorcycleDiyOutlookBoxItem;
//# sourceMappingURL=MotorcycleDiyOutlookBoxItem.js.map
