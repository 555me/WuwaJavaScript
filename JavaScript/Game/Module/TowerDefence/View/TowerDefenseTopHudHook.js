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
        this.qLv = [3, 2]
    }
    async OnInitAsync(e)
    {
        await Promise.resolve();
        this.OLv(!0)
    }
    OnShow()
    {
        this.OLv(!0)
    }
    OnHide()
    {}
    OnAddEventListener(e)
    {}
    OnRemoveEventListener(e)
    {}
    OnRefresh()
    {
        this.OLv(!0)
    }
    OnReset()
    {
        this.OLv(!1)
    }
    OLv(e)
    {
        var s = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData;
        if (s)
            for (const o of this.qLv) s.SetChildVisible(8, o, !e)
    }
}
exports.TowerDefenseTopHudHook = TowerDefenseTopHudHook;
//# sourceMappingURL=TowerDefenseTopHudHook.js.map
