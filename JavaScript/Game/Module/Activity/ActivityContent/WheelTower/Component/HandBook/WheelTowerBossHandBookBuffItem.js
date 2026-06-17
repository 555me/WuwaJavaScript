"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBossHandBookBuffItem = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerBossHandBookDescItem_1 = require("./WheelTowerBossHandBookDescItem");
class WheelTowerBossHandBookBuffItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Gxt = void 0, this._su = () => new WheelTowerBossHandBookDescItem_1
            .WheelTowerBossHandBookDescItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Gxt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this._su)
    }
    Refresh(t, e, o) {
        var r = t.Round,
            s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("WheelTower_BossHandBook_BossRound") ?? "",
            s = StringUtils_1.StringUtils.Format(s, r.toString());
        this.GetText(0)
            .SetText(s);
        const i = [];
        t.BuffIdList.forEach(e => {
            e = {
                BuffId: e,
                IsActivate: t.IsActivate
            };
            i.push(e)
        }), this.Gxt?.RefreshByData(i)
    }
}
exports.WheelTowerBossHandBookBuffItem = WheelTowerBossHandBookBuffItem;
//# sourceMappingURL=WheelTowerBossHandBookBuffItem.js.map
