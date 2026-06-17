"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerHpItem = void 0;
const UE = require("ue"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class GuessJokerHpItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SPe = void 0, this.eGg = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSprite(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1), this.eGg = !0
    }
    Refresh(e, t, s) {
        this.eGg && !e && this.ShowBrokenAnim(), this.GetSprite(0)
            .SetUIActive(e), this.GetItem(1)
            .SetUIActive(!e), this.eGg = e
    }
    ShowBrokenAnim() {
        this.SPe || (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())), this.SPe
            .PlayLevelSequenceByName("Damage")
    }
}
exports.GuessJokerHpItem = GuessJokerHpItem;
//# sourceMappingURL=GuessJokerHpItem.js.map
