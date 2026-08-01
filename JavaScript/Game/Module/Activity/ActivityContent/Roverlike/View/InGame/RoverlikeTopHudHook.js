"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTopHudHook = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
RoverlikeBattleTopPanel_1 = require("./RoverlikeBattleTopPanel");
class RoverlikeTopHudHook
{
    constructor()
    {
        this.DSv = void 0;
        this.xSv = [4, 3, 2, 1, 7, 8, 6]
    }
    async OnInitAsync(e)
    {
        var t = new RoverlikeBattleTopPanel_1.RoverlikeBattleTopPanel;
        await t.CreateThenShowByResourceIdAsync("UiItem_RoverRogueCaption"; e.GetRootItem(), !1);
        t.SetCurrencyEnableClick(!1);
        t.SetRefreshEnabled(!0);
        this.DSv = t;
        this.BSv(!0)
    }
    OnShow()
    {
        this.DSv && (this.BSv(!0); this.DSv.StartShow())
    }
    OnHide()
    {
        this.DSv?.EndShow()
    }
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
        this.BSv(!1);
        this.DSv = void 0
    }
    BSv(e)
    {
        var t = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData;
        if (t)
            for (const o of this.xSv) t.SetChildVisible(8, o, !e)
    }
}
exports.RoverlikeTopHudHook = RoverlikeTopHudHook;
//# sourceMappingURL=RoverlikeTopHudHook.js.map
