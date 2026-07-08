"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateTipsItem = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GachaAccumulateContentFactory_1 = require("./GachaAccumulateContentFactory");
class GachaAccumulateTipsItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Dqp = 0;
        this.Gqp = new Map
    }
    async RefreshView(a; t = !0)
    {
        var s, i;
        if (0 !== this.Dqp && this.Gqp.get(this.Dqp)?.SetActive(!1), ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulateConfig(a))
        {
            this.Dqp = a;
            let e = this.Gqp.get(a);
            e || (s = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetGachaAccumulateTipsPrefabPath(a); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s), await (i = GachaAccumulateContentFactory_1.GachaAccumulateContentFactory.CreateTipsContent(a)).CreateThenShowByPathAsync(s; this.RootItem); this.Gqp.set(a, i); e = i), e.RefreshView(a, t);
            e.SetActive(!0)
        }
    }
}
exports.GachaAccumulateTipsItem = GachaAccumulateTipsItem;
//# sourceMappingURL=GachaAccumulateTipsItem.js.map
