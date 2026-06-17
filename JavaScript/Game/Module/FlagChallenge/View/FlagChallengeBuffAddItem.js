"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffAddItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class FlagChallengeBuffAddItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemData = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh(e) {
        this.ItemData = e;
        var t = this.GetTexture(0);
        this.SetTextureByPath(e.IconPath, t), this.GetText(1)
            .ShowTextNew(e.NameKey), this.GetText(2)
            .SetText(e.Value), Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, this.constructor
                .name, ["", this.ItemData])
    }
}
exports.FlagChallengeBuffAddItem = FlagChallengeBuffAddItem;
//# sourceMappingURL=FlagChallengeBuffAddItem.js.map
