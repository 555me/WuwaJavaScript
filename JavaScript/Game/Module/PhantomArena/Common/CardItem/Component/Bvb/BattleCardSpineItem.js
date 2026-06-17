"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleCardSpineItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class BattleCardSpineItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.CardConfigId = 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.SpineSkeletonAnimationComponent]]
    }
    async OnBeforeStartAsync()
    {

        await this.RAr(this.CardConfigId)
    }
    async RAr(e)
    {

        var i;
        e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e);
        t = e.SpineAtlas;
        e = e.SpineSkeleton;
        StringUtils_1.StringUtils.IsBlank(t) || StringUtils_1.StringUtils.IsBlank(e) || (i = this.GetSpine(0), await this.SetSpineAssetByPath(t, e, i); this.PlaySpineAnim("idle", !0))
    }
    async RefreshSpineById(e)
    {

        this.CardConfigId !== e && (this.CardConfigId = e, await this.RAr(e))
    }
    PlaySpineAnim(e, i)
    {

        var t = this.GetSpine(0);
        t.IsValid() && (t = t.SetAnimation(0, e, i), "start" === e) && t?.AnimationComplete.Add(() =>
        {

            this.PlaySpineAnim("idle", !0)
        })
    }
    SetCardConfigId(e)
    {

        this.CardConfigId = e
    }
}
exports.BattleCardSpineItem = BattleCardSpineItem;
//# sourceMappingURL=BattleCardSpineItem.js.map
