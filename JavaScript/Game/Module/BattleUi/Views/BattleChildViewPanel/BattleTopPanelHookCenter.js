"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTopPanelHookCenter = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
class BattleTopPanelHookCenter
{
    get kSv()
    {
        return ModelManager_1.ModelManager.BattleUiModel.TopPanelHooks
    }
    async OnInitAsync(e)
    {
        var o = [];
        for (const t of this.kSv) o.push(t.OnInitAsync(e));
        await Promise.all(o)
    }
    OnShow(e)
    {
        for (const o of this.kSv) o.OnShow(e)
    }
    OnHide(e)
    {
        for (const o of this.kSv) o.OnHide(e)
    }
    OnAddEventListener(e)
    {
        for (const o of this.kSv) o.OnAddEventListener(e)
    }
    OnRemoveEventListener(e)
    {
        for (const o of this.kSv) o.OnRemoveEventListener(e)
    }
    OnRefresh(e)
    {
        for (const o of this.kSv) o.OnRefresh(e)
    }
    OnReset(e)
    {
        for (const o of this.kSv) o.OnReset(e);
        this.Clear()
    }
    Clear()
    {
        ModelManager_1.ModelManager.BattleUiModel.TopPanelHooks.length = 0
    }
}
exports.BattleTopPanelHookCenter = BattleTopPanelHookCenter;
//# sourceMappingURL=BattleTopPanelHookCenter.js.map
