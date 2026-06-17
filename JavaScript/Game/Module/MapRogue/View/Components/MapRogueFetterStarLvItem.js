"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRogueFetterStarLvItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class MapRogueFetterStarLvItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite]
        ]
    }
    Refresh(t, e, r) {
        this.Data = t;
        var s = this.GetText(0);
        s.SetText(t.StageStarLv.toString()), s.SetChangeColor(t.CurrentLv === t.StageLv, s.changeColor), this
            .GetSprite(1)
            .SetUIActive(t.StageLv < t.MaxLv)
    }
}
exports.MapRogueFetterStarLvItem = MapRogueFetterStarLvItem;
//# sourceMappingURL=MapRogueFetterStarLvItem.js.map
