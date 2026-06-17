"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerDecoItem = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyStickerDecoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Hea = void 0, this.G2e = void 0, this.OnClickToggleBack =
            void 0, this.jbe = () => {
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
    async OnBeforeStartAsync() {
        return this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), Promise.resolve()
    }
    Refresh(e, t, i) {
        if (e) {
            var r = !this.Pe || this.Pe.ItemId !== e.ItemId,
                o = (this.Pe = e, this.GetSprite(1)),
                s = this.GetItem(2),
                a = this.GetTexture(3),
                n = this.GetItem(4),
                h = this.GetItem(5),
                c = this.GetItem(6),
                M = this.GetItem(7),
                d = this.GetItem(8),
                M = (o.SetUIActive(!1), s.SetUIActive(!1), a.SetUIActive(!1), n.SetUIActive(!1), c.SetUIActive(!
                        1), M.SetUIActive(!1), d.SetUIActive(!1), e.IsSticker ? ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetSelectedStickerId(e.Part) : ModelManager_1.ModelManager
                    .MotorcycleDiyModel.GetSelectedDecorationId(e.Part)),
                l = M === e.ItemId;
            if (e.ItemId <= 0) {
                var M = e.IsSticker ? CommonParamById_1.configCommonParamById.GetStringConfig(
                        "MotorEmptyStickerIcon") : CommonParamById_1.configCommonParamById.GetStringConfig(
                        "MotorEmptyDecorationIcon"),
                    g = e.IsSticker ? ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultSticker(e
                        .Part) : ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipDefaultDecoration(e
                    .Part);
                s.SetUIActive(!0), this.SetTextureByPath(M, a), c.SetUIActive(g), h.SetUIActive(!1), this.G2e =
                    void 0
            } else {
                s = e.IsSticker ? ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e.ItemId) :
                    ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e.ItemId);
                if (!s) return;
                o.SetUIActive(!0), a.SetUIActive(!0), this.SetTextureByPath(s.Icon, a);
                M = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(s.QualityId);
                this.SetSpriteByPath(M.Path, o, !1);
                const m = e.IsSticker ? ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e
                    .ItemId) : ModelManager_1.ModelManager.MotorcycleDiyModel.GetDecorationState(e.ItemId);
                g = void 0 === this.G2e || this.G2e !== m;
                switch (this.G2e = m) {
                    case 2:
                    case 0:
                        break;
                    case 3:
                        d.SetUIActive(l);
                        break;
                    case 4:
                        n.SetUIActive(!0);
                        break;
                    case 1:
                        c.SetUIActive(!0)
                }(r || g) && (h.SetUIActive(3 === m), this.Hea?.StopCurrentSequence(!1, !0), this.Hea
                    ?.PlayOrReplaySequenceByName("Lock"), 1 !== m) && ModelManager_1.ModelManager
                    .MotorcycleDiyModel.CheckRedDotInViewOpenCache(e.ItemId) && (ModelManager_1.ModelManager
                        .MotorcycleDiyModel.RemoveRedDotInViewOpenCache(e.ItemId), h.SetUIActive(!0), this.Hea
                        .PlayOrReplaySequenceByName("Unlock"))
            }
            const m = l ? 1 : 0;
            this.GetExtendToggle(0)
                .SetToggleState(m, !1)
        }
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyStickerDecoItem = MotorcycleDiyStickerDecoItem;
//# sourceMappingURL=MotorcycleDiyStickerDecoItem.js.map
