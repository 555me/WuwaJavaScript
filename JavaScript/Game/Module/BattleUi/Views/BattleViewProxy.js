"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleViewProxy = void 0;
class BattleViewProxy
{

    constructor()
    {

        this.HeadStatePanel = void 0;
        this.BattleView = void 0
    }
    RegisterBattleView(t)
    {

        this.BattleView = t
    }
    GetTopPanelPhoneMsgButtonItem()
    {

        return this.BattleView.GetTopPanelPhoneMsgButtonItem()
    }
    GetTopPanelPhoneMsgButton()
    {

        return this.BattleView.GetTopPanelPhoneMsgButton()
    }
}
exports.BattleViewProxy = BattleViewProxy;
//# sourceMappingURL=BattleViewProxy.js.map
