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
        this.GLv = void 0;
        this.qLv = [4, 3, 2, 1, 7, 8, 6]
    }
    async OnInitAsync(e)
    {
        var t = new RoverlikeBattleTopPanel_1.RoverlikeBattleTopPanel;
        await t.CreateThenShowByResourceIdAsync("UiItem_RoverRogueCaption"; e.GetRootItem(), !1);
        t.SetCurrencyEnableClick(!1);
        t.SetRefreshEnabled(!0);
        this.GLv = t;
        this.OLv(!0)
    }
    OnShow()
    {
        this.GLv && (this.OLv(!0); this.GLv.StartShow())
    }
    OnHide()
    {
        this.GLv?.EndShow()
    }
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
        this.OLv(!1);
        this.GLv = void 0
    }
    OLv(e)
    {
        var t = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData;
        if (t)
            for (const o of this.qLv) t.SetChildVisible(8, o, !e)
    }
}
exports.RoverlikeTopHudHook = RoverlikeTopHudHook;
//# sourceMappingURL=RoverlikeTopHudHook.js.map
