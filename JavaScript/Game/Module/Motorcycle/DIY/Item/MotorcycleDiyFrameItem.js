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
        super(...arguments), this.rEg = 0, this.Hea = void 0, this.OnClickToggleBack = void 0, this.jbe = () => {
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
    Refresh(e, t, r) {
        this.rEg = e.ItemId;
        var s = this.GetTexture(1),
            i = this.GetTexture(2),
            a = this.GetTexture(3),
            o = this.GetItem(4),
            h = this.GetItem(5),
            n = this.GetItem(6),
            c = this.GetItem(7),
            M = this.GetItem(8),
            n = (o.SetUIActive(!1), h.SetUIActive(!1), n.SetUIActive(!1), c.SetUIActive(!1), M.SetUIActive(!1), this.Hea?.StopCurrentSequence(!1, !0), this.Hea?.PlayOrReplaySequenceByName("Lock"), ModelManager_1.ModelManager.MotorcycleDiyModel.GetSelectedFrameId()),
            l = n === e.ItemId,
            n = ModelManager_1.ModelManager.MotorcycleDiyModel.GetFrameState(e.ItemId);
        switch (n) {
            case 2:
            case 0:
                break;
            case 3:
                h.SetUIActive(!0), M.SetUIActive(l);
                break;
            case 4:
                c.SetUIActive(!0);
                break;
            case 1:
                o.SetUIActive(!0)
        }
        1 !== n && ModelManager_1.ModelManager.MotorcycleDiyModel.CheckRedDotInViewOpenCache(e.ItemId) && (ModelManager_1.ModelManager.MotorcycleDiyModel.RemoveRedDotInViewOpenCache(e.ItemId), h.SetUIActive(!0), this.Hea.PlayOrReplaySequenceByName("Unlock"));
        n = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e.ItemId), e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorQualityConfig(n.QualityId), this.SetTextureByPath(n.ModelIconPath, s), this.SetTextureByPath(e.FramePath, i), this.SetTextureByPath(e.FrameShinePath, a), n = l ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(n, !1)
    }
    OnSelected() {
        this.jbe()
    }
}
exports.MotorcycleDiyFrameItem = MotorcycleDiyFrameItem;
//# sourceMappingURL=MotorcycleDiyFrameItem.js.map