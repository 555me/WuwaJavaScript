"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendPreviewEquipItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
VisionFetterSuitItem_1 = require("../../VisionFetterSuitItem");
class VisionNewRecommendPreviewEquipItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.sl_ = []
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        for (let e = 0; e < 5; e++)
        {
            var i = new PhantomItem;
            this.sl_.push(i), t.push(i.CreateThenShowByActorAsync(this.GetItem(0 + e).GetOwner()))
        }
        await Promise.all(t)
    }
    Update(t)
    {
        for (let e = 0; e < this.sl_.length; e++)
        {
            var i = t[e];
            i ? this.sl_[e].Update(i) : this.sl_[e].Reset()
        }
    }
}
exports.VisionNewRecommendPreviewEquipItem = VisionNewRecommendPreviewEquipItem;
class PhantomItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.bxt = void 0;
        this.gty = () =>
        {
            var e, t;
            this.$8i && (e = this.$8i.PhantomId, void 0 !== (t = this.$8i.UniqueId) && 0 < t ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(t, e) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISprite], [6, UE.UITexture], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIText]];
        this.BtnBindInfo = [[8;
this.gty]]
    }
    async OnBeforeStartAsync()
    {
        this.bxt = new VisionFetterSuitItem_1.VisionFetterSuitItem, await this.bxt.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    OnStart()
    {
        this.GetItem(4).SetUIActive(!1)
    }
    Reset()
    {
        this.GetItem(0).SetUIActive(!1)
    }
    Update(e)
    {
        this.$8i = e;
        this.GetItem(0).SetUIActive(!0);
        this.mFe();
        this.m8i();
        this.ol_();
        this.q7i();
        this.Olt()
    }
    mFe()
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(this.$8i.PhantomId);
        e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomQualityBgSprite(e.QualityId);
        this.SetSpriteByPath(e; this.GetSprite(1), !1)
    }
    m8i()
    {
        var e = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetFetterGroupById(this.$8i.FetterGroupId);
        this.bxt.Update(e)
    }
    ol_()
    {
        var e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.$8i.PhantomId);
        this.SetTextureByPath(e.IconMiddle; this.GetTexture(2))
    }
    q7i()
    {
        this.GetText(7).SetText(this.$8i.Cost.toString())
    }
    Olt()
    {
        this.GetText(9).SetText("+" + this.$8i.Level.toString())
    }
}
//# sourceMappingURL=VisionNewRecommendPreviewEquipItem.js.map
