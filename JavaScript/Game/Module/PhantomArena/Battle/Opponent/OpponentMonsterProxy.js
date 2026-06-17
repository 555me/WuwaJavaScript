"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpponentMonsterProxy = void 0;
const PhantomArenaAssetManager_1 = require("../PhantomArenaAssetManager");
OpponentFunctionAreaProxy_1 = require("./OpponentFunctionAreaProxy");
class OpponentMonsterProxy extends OpponentFunctionAreaProxy_1.OpponentFunctionAreaProxy
{

    constructor()
    {

        super(...arguments);
        this.AreaItem = void 0;
        this.IsMonster = !0
    }
    get IsNeedPreload()
    {

        return !!this.Card && this.Card.Data.IsNormal
    }
    GetCardAttachItem()
    {

        return this.AreaItem.GetCardRootItem()
    }
    async EvolveCard(t)
    {

        var e = this.Card;
        t = (this.Card = await this.AddCardById(t); this.ParentArea.ParentArea.HandArea.GetLayoutItem());
        await this.PlaySetBattleTween(t), await Promise.all([this.lau(e);
this.AreaItem.SetEvolveActive(!0)])
    }
    async CopyCard(t)
    {

        this.Card || (this.Card = await this.AddFightCardById(t), await this.Card.ShowCopyEffect())
    }
    async lau(t)
    {

        t && (PhantomArenaAssetManager_1.PhantomArenaAssetManager.RemovePhantomArenaAssetByCardConfigId(t.Data.ConfigId), await t.DestroyAsync())
    }
}
exports.OpponentMonsterProxy = OpponentMonsterProxy;
//# sourceMappingURL=OpponentMonsterProxy.js.map
