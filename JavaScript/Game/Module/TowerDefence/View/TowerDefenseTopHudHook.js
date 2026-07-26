"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseTopHudHook = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class TowerDefenseTopHudHook
{
    constructor()
    {
        this.xSv = [3, 2]
    }
    async OnInitAsync(e)
    {
        await Promise.resolve();
        this.BSv(!0)
    }
    OnShow()
    {
        this.BSv(!0)
    }
    OnHide()
    {}
    OnAddEventListener(e)
    {}
    OnRemoveEventListener(e)
    {}
    OnRefresh()
    {
        this.BSv(!0)
    }
    OnReset()
    {
        this.BSv(!1)
    }
    BSv(e)
    {
        var s = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData;
        if (s)
            for (const o of this.xSv) s.SetChildVisible(8, o, !e)
    }
}
exports.TowerDefenseTopHudHook = TowerDefenseTopHudHook;
//# sourceMappingURL=TowerDefenseTopHudHook.js.map
