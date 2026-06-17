"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyFrameItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MotorcycleDiyFrameItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.rEg = 0, this.Hea = void 0, this.G2e = void 0, this.OnClickToggleBack =
            void 0, this.jbe = () => {
                this.rEg && this.OnClickToggleBack?.(this.rEg, this.GetExtendToggle(0), this.GetItem(6))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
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
    Refresh(e, t, s) {
        var i = this.rEg !== e.ItemId,
            r = (this.rEg = e.ItemId, this.GetTexture(1)),
            a = this.GetTexture(2),
            h = this.GetTexture(3),
            o = this.GetItem(4),
            n = this.GetItem(5),
            c = this.GetItem(6),
            M = this.GetItem(7),
            l = this.GetItem(8),
            c = (o.SetUIActive(!1), c.SetUIActive(!1), M.SetUIActive(!1), l.SetUIActive(!1), ModelManager_1
                .ModelManager.MotorcycleDiyModel.GetSelectedFrameId()),
            d = c === e.ItemId,
            c = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e.ItemId),
            g = void 0 === this.G2e || this.G2e !== c;
        switch (this.G2e = c) {
            case 2:
            case 0:
                break;
            case 3:
                l.SetUIActive(d);
                break;
            case 4:
                M.SetUIActive(!0);
                break;
            case 1:
                o.SetUIActive(!0)
        }(i || g) && (n.SetUIActive(3 === c), this.Hea?.StopCurrentSequence(!1, !0), this.Hea
            ?.PlayOrReplaySequenceByName("Lock"), 1 !== c) && ModelManager_1.ModelManager.MotorcycleDiyModel
            .CheckRedDotInViewOpenCache(e.ItemId) && (ModelManager_1.ModelManager.MotorcycleDiyModel
                .RemoveRedDotInViewOpenCache(e.ItemId), n.SetUIActive(!0), this.Hea.PlayOrReplaySequenceByName(
                    "Unlock"));
        i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e.ItemId), g = ConfigManager_1
            .ConfigManager.MotorDiyConfig.GetMotorQualityConfig(i.QualityId), this.SetTextureByPath(i
                .ModelIconPath, r), this.SetTextureByPath(g.FramePath, a), this.SetTextureByPath(g
                .FrameShinePath, h), c = d ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(c, !1)
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyFrameItem = MotorcycleDiyFrameItem;
//# sourceMappingURL=MotorcycleDiyFrameItem.js.map
