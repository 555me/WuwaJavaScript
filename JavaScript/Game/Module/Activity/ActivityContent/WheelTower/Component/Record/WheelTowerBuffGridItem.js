"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerBuffGridItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    MediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class WheelTowerBuffGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Q$l = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Q$l = new MediumItemGrid_1.MediumItemGrid, await this.Q$l.CreateThenShowByActorAsync(this.GetItem(
                6)
            .GetOwner())
    }
    OnStart() {
        this.Q$l?.BindOnCanExecuteChange(() => !1), this.Q$l?.SetToggleInteractive(!1)
    }
    Refresh(e, r, t) {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetBuffConfigById(e);
        e && (e = {
            Type: 4,
            IconPath: e.Icon,
            BottomTextId: e.Name,
            IsQualityHidden: !0
        }, this.Q$l?.Apply(e))
    }
}
exports.WheelTowerBuffGridItem = WheelTowerBuffGridItem;
//# sourceMappingURL=WheelTowerBuffGridItem.js.map
