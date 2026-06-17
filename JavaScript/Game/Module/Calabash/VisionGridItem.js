"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionGridItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    MediumItemGrid_1 = require("../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract");
class VisionGridItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.sft = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.jmi()])
    }
    async jmi() {
        this.sft = new MediumItemGrid_1.MediumItemGrid, await this.sft.CreateThenShowByActorAsync(this.GetItem(
                0)
            .GetOwner())
    }
    MRu(e) {
        var i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(e),
            i = ConfigManager_1.ConfigManager.CalabashConfig.GetCalabashDevelopRewardByMonsterId(i.MonsterId),
            i = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterInfoConfig(i.MonsterInfoId),
            r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemConfigData(e),
            r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomQualityBgSprite(r.QualityId),
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: e,
                IconPath: i.Icon,
                QualityIcon: r
            };
        this.sft.Apply(e)
    }
    Refresh(e, i, r) {
        this.MRu(e)
    }
    RefreshByData(e) {
        this.MRu(e)
    }
}
exports.VisionGridItem = VisionGridItem;
//# sourceMappingURL=VisionGridItem.js.map
