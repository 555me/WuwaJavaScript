"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyStickerItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnClickToggleBack = void 0, this.jbe = () => {
            this.Pe && this.OnClickToggleBack?.(this.Pe.StickerId, this.GetExtendToggle(0), this.GetItem(7))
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
            var i = this.GetSprite(1),
                s = this.GetItem(2),
                a = this.GetTexture(3),
                o = this.GetItem(4),
                n = this.GetItem(5),
                c = this.GetItem(6),
                h = this.GetItem(7);
            if (i.SetUIActive(!1), s.SetUIActive(!1), a.SetUIActive(!1), o.SetUIActive(!1), n.SetUIActive(!1), c
                .SetUIActive(!1), h.SetUIActive(!1), e.StickerId <= 0) {
                s.SetUIActive(!0);
                s = CommonParamById_1.configCommonParamById.GetStringConfig("MotorEmptyStickerIcon"), s = (this
                    .SetTextureByPath(s, a), ModelManager_1.ModelManager.MotorcycleDiyModel
                    .IsEquipDefaultSticker(e.StickerPart));
                c.SetUIActive(s)
            } else {
                s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e.StickerId);
                if (!s) return;
                i.SetUIActive(!0), a.SetUIActive(!0), this.SetTextureByPath(s.Icon, a);
                a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(s.QualityId);
                this.SetSpriteByPath(a.Path, i, !1);
                const M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e.StickerId);
                switch (M) {
                    case 2:
                    case 0:
                        break;
                    case 3:
                        n.SetUIActive(!0);
                        break;
                    case 4:
                        o.SetUIActive(!0);
                        break;
                    case 1:
                        c.SetUIActive(!0)
                }
                h.SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewItem(e.StickerId))
            }
            const M = ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedStickerId(e.StickerPart) === e
                .StickerId ? 1 : 0;
            this.GetExtendToggle(0)
                .SetToggleState(M, !1)
        }
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyStickerItem = MotorcycleDiyStickerItem;
//# sourceMappingURL=MotorcycleDiyStickerItem.js.map
