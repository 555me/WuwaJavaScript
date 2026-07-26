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
        this.Kqv = void 0;
        this.$be = void 0;
        this.tw1 = () =>
        {
            this.qYv() ? !0 === this.CNe?.HasSaveProgress() ? ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootViewRequestAsync() : ControllerHolder_1.ControllerHolder.RoverlikeController.OpenRoverRogueLootSelectViewAsync(this.Qqv(); this.Nqv) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RoverRogue_LootUnlockHint")
        };
        this.Nqv = (t, e) =>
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
        this.Kqv = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.$be = new RoverlikeLootStarLayout, await Promise.all([this.Kqv.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.$be.CreateThenShowByResourceIdAsync(ROVERLIKE_LOOT_STAR_LAYOUT_RESOURCE_ID; this.GetItem(3))]);
        this.Kqv.SetAllowClickBack(!1);
        this.Kqv.BindOnExtendToggleClicked(this.tw1)
    }
    OnStart()
    {
        this.Refresh()
    }
    OnBeforeDestroy()
    {
        this.Kqv = void 0;
        this.$be = void 0
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    Refresh()
    {
        this.nIv(this.Qqv())
    }
    qYv()
    {
        return !0 === this.CNe?.IsLootFeatureUnlocked()
    }
    Qqv()
    {
        return this.CNe?.GetEquippedLootId() ?? 0
    }
    nIv(t)
    {
        var e = this.qYv();
        i = e && 0 < t ? ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfig(t) : void 0;
        r = !!i;
        e = (this.GetItem(3)?.SetUIActive(r); this.GetSprite(4)?.SetUIActive(r); this.GetItem(5)?.SetUIActive(!e), i && (r = {
            Data: void 0,
            Type: 4,
            IconPath: i.Icon,
            IsQualityHidden: !0
        }; this.Kqv?.Apply(r)); this.UNv(i ? t : 0, i?.MaxLevel ?? 0); this.GetText(1));
        e && (i ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, i.Name) : LguiUtil_1.LguiUtil.TrySetLocalTextNew(e, "RoverRogue_LootSystemUnlock"));
        this.SetRedDotShow(!0 === this.CNe?.HasNewLootUnlockRedDot())
    }
    UNv(e, i)
    {
        e <= 0 || i <= 0 ? (this.$be?.SetVisible(!1); this.$be?.SetStars(0, 0)) : (this.$be?.SetVisible(!0), ControllerHolder_1.ControllerHolder.RoverlikeController.GetEquippedLootLevelAsync().then(t =>
        {
            this.IsDestroyOrDestroying || this.Qqv() !== e || this.$be?.SetStars(t, i)
        }))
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
        this.Ery = void 0;
        this.zbe = () => new RoverlikeLootStarItem_1.RoverlikeLootStarItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Ery = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.zbe; this.GetItem(1).GetOwner())
    }
    OnBeforeDestroy()
    {
        this.Ery = void 0
    }
    SetVisible(t)
    {
        this.SetUiActive(t)
    }
    SetStars(e, i)
    {
        var r = [];
        for (let t = 0; t < i; t++) r.push(t < e);
        this.Ery?.RefreshByData(r)
    }
}
//# sourceMappingURL=RoverlikeEquipmentPanel.js.map
