"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleBuyRoleStarItem = void 0;
const UE = require("ue"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    SEQ_LIGHT = "Light";
class RogueBattleBuyRoleStarItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e, t, r) {
        this.GetSprite(0)
            .SetUIActive(!0), this.GetSprite(1)
            .SetUIActive(e), this.SetPreviewAnimOn(!1)
    }
    SetPreviewAnimOn(e) {
        this.GetSprite(2)
            .SetUIActive(e), this.GetItem(3)
            .SetUIActive(e), this.GetItem(4)
            .SetUIActive(e), e ? this.SPe.GetCurrentSequence() === SEQ_LIGHT ? this.SPe.ReplaySequenceByKey(
                SEQ_LIGHT) : (this.SPe.StopPlayingSequence(!1, !0), this.SPe.PlayLevelSequenceByName(
            SEQ_LIGHT)) : this.SPe?.StopSequenceByKey("Light")
    }
}
exports.RogueBattleBuyRoleStarItem = RogueBattleBuyRoleStarItem;
//# sourceMappingURL=RogueBattleBuyRoleStarItem.js.map
