"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyEditStickerDecoItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyEditStickerDecoItem extends GridProxyAbstract_1.GridProxyAbstract {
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
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.jbe]
        ]
    }
    Refresh(e, t, i) {
        if (e) {
            this.Pe = e;
            var r = this.GetSprite(1),
                o = this.GetItem(2),
                s = this.GetTexture(3),
                a = this.GetItem(4),
                n = this.GetItem(5),
                h = this.GetItem(6),
                M = this.GetItem(7),
                c = this.GetItem(8),
                M = (r.SetUIActive(!1), o.SetUIActive(!1), s.SetUIActive(!1), a.SetUIActive(!1), M.SetUIActive(!
                        1), c.SetUIActive(!1), n.SetUIActive(!1), e.IsSticker ? ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetSelectedStickerId(e.Part) : ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetSelectedDecorationId(e.Part)),
                c = M === e.ItemId;
            if (h.SetUIActive(c), e.ItemId <= 0) {
                M = e.IsSticker ? CommonParamById_1.configCommonParamById.GetStringConfig(
                    "MotorEmptyStickerIcon") : CommonParamById_1.configCommonParamById.GetStringConfig(
                    "MotorEmptyDecorationIcon");
                o.SetUIActive(!0), this.SetTextureByPath(M, s), n.SetUIActive(!1)
            } else {
                h = e.IsSticker ? ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e.ItemId) :
                    ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e.ItemId);
                if (!h) return;
                r.SetUIActive(!0), s.SetUIActive(!0), this.SetTextureByPath(h.Icon, s);
                o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(h.QualityId), M = (this
                    .SetSpriteByPath(o.Path, r, !1), e.IsSticker ? ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetStickerState(e.ItemId) : ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetDecorationState(e.ItemId));
                4 === M && a.SetUIActive(!0)
            }
            n = c ? 1 : 0;
            this.GetExtendToggle(0)
                .SetToggleState(n, !1)
        }
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyEditStickerDecoItem = MotorcycleDiyEditStickerDecoItem;
//# sourceMappingURL=MotorcycleDiyEditStickerDecoItem.js.map
