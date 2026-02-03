"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerDecoItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyStickerDecoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnClickToggleBack = void 0, this.jbe = () => {
            this.Pe && this.OnClickToggleBack?.(this.Pe.ItemId, this.GetExtendToggle(0), this.GetItem(7))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(e, r, t) {
        if (e) {
            this.Pe = e;
            var o = this.GetSprite(1),
                a = this.GetItem(2),
                i = this.GetTexture(3),
                s = this.GetItem(4),
                n = this.GetItem(5),
                c = this.GetItem(6),
                M = this.GetItem(7);
            if (o.SetUIActive(!1), a.SetUIActive(!1), i.SetUIActive(!1), s.SetUIActive(!1), n.SetUIActive(!1), c.SetUIActive(!1), M.SetUIActive(!1), e.ItemId <= 0) {
                var h = e.IsSticker ? CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerIcon") : CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyDecorationIcon"),
                    d = e.IsSticker ? ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(e.Part) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(e.Part);
                a.SetUIActive(!0), this.SetTextureByPath(h, i), c.SetUIActive(d)
            } else {
                a = e.IsSticker ? ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e.ItemId) : ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e.ItemId);
                if (!a) return;
                o.SetUIActive(!0), i.SetUIActive(!0), this.SetTextureByPath(a.Icon, i);
                h = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(a.QualityId);
                this.SetSpriteByPath(h.Path, o, !1);
                const g = e.IsSticker ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.ItemId) : ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e.ItemId);
                switch (g) {
                    case 2:
                    case 0:
                        break;
                    case 3:
                        n.SetUIActive(!0);
                        break;
                    case 4:
                        s.SetUIActive(!0);
                        break;
                    case 1:
                        c.SetUIActive(!0)
                }
                M.SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e.ItemId))
            }
            const g = (e.IsSticker ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e.Part) : ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedDecorationId(e.Part)) === e.ItemId ? 1 : 0;
            this.GetExtendToggle(0).SetToggleState(g, !1)
        }
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyStickerDecoItem = MotorcycleDiyStickerDecoItem;
//# sourceMappingURL=MotorcycleDiyStickerDecoItem.js.map