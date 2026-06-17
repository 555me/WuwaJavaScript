"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EndlessSpeedUpTips = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class EndlessSpeedUpTips extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$pt = void 0
    }
    OnStart()
    {

        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async OnShowAsyncImplementImplement()
    {

        var e = new CustomPromise_1.CustomPromise;
        await this.$pt?.PlaySequenceAsync("Start", e)
    }
    async OnHideAsyncImplementImplement()
    {

        var e = this.$pt?.GetCurrentStopPromise("Start");
        e = (e?.IsPending() && await e.Promise, new CustomPromise_1.CustomPromise);
        await this.$pt?.PlaySequenceAsync("Close", e)
    }
}
exports.EndlessSpeedUpTips = EndlessSpeedUpTips;
//# sourceMappingURL=EndlessSpeedUpTips.js.map
