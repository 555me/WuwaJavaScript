"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeEquipmentPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid");
ScrollingTipsController_1 = require("../../../../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeLootStarItem_1 = require("../Loot/Item/RoverlikeLootStarItem");
ROVERLIKE_LOOT_STAR_LAYOUT_RESOURCE_ID = "UiItem_RoverLikeStarHLayout";
class RoverlikeEquipmentPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.G$v = void 0;
        this.$be = void 0;
        this.tw1 = () =>
        {
            this.LMy() ? !0 === this.CNe?.HasSaveProgress() ? ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootViewRequest() : ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootSelectView(this.q$v(); this.D$v) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LootUnlockHint")
        };
        this.D$v = (t, e) =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueOutGameLootChangeRequest(t, e; t =>
            {
                t && this.Refresh()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.tw1]]
    }
    async OnBeforeStartAsync()
    {
        this.G$v = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.$be = new RoverlikeLootStarLayout, await Promise.all([this.G$v.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.$be.CreateThenShowByResourceIdAsync(ROVERLIKE_LOOT_STAR_LAYOUT_RESOURCE_ID; this.GetItem(3))]);
        this.G$v.SetAllowClickBack(!1);
        this.G$v.BindOnExtendToggleClicked(this.tw1)
    }
    OnStart()
    {
        this.Refresh()
    }
    OnBeforeDestroy()
    {
        this.G$v = void 0;
        this.$be = void 0
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    Refresh()
    {
        this.GPv(this.q$v())
    }
    LMy()
    {
        return !0 === this.CNe?.IsLootFeatureUnlocked()
    }
    q$v()
    {
        return this.CNe?.GetEquippedLootId() ?? 0
    }
    GPv(t)
    {
        var e = this.LMy();
        i = e && 0 < t ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(t) : void 0;
        r = !!i;
        e = (this.GetItem(3)?.SetUIActive(r); this.GetSprite(4)?.SetUIActive(r); this.GetItem(5)?.SetUIActive(!e), i && (r = {
            Data: void 0,
            Type: 4,
            IconPath: i.Icon,
            IsQualityHidden: !0
        }; this.G$v?.Apply(r)); this.obv(i ? t : 0, i?.MaxLevel ?? 0); this.GetText(1));
        e && (i ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, i.Name) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, "RoverRogue_LootSystemUnlock"));
        this.SetRedDotShow(!0 === this.CNe?.HasNewLootUnlockRedDot())
    }
    obv(t, e)
    {
        t <= 0 || e <= 0 ? (this.$be?.SetVisible(!1); this.$be?.SetStars(0, 0)) : (this.$be?.SetVisible(!0); this.$be?.SetStars(ControllerHolder_1.ControllerHolder.RoverlikeController.GetEquippedLootLevel(), e))
    }
    SetRedDotShow(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
}
exports.RoverlikeEquipmentPanel = RoverlikeEquipmentPanel;
class RoverlikeLootStarLayout extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.T3y = void 0;
        this.zbe = () => new RoverlikeLootStarItem_1.RoverlikeLootStarItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.T3y = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.zbe; this.GetItem(1).GetOwner())
    }
    OnBeforeDestroy()
    {
        this.T3y = void 0
    }
    SetVisible(t)
    {
        this.SetUiActive(t)
    }
    SetStars(e, i)
    {
        var r = [];
        for (let t = 0; t < i; t++) r.push(t < e);
        this.T3y?.RefreshByData(r)
    }
}
//# sourceMappingURL=RoverlikeEquipmentPanel.js.map
