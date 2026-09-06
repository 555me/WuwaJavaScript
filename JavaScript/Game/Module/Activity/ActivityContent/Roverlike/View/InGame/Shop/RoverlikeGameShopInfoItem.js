"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopInfoItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
ButtonItem_1 = require("../../../../../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeGameShopCostItem_1 = require("./RoverlikeGameShopCostItem");
class RoverlikeGameShopInfoItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.m8t = void 0;
        this.XUv = void 0;
        this.Mke = void 0;
        this.YUv = 0;
        this.p5t = () =>
        {
            this.Mke?.()
        }
    }
    BindOnConfirm(e)
    {
        this.Mke = e
    }
    SetCurrencyContext(e)
    {
        this.YUv = e
    }
    Refresh(e)
    {
        var t, i;
        e && (t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetItemConfig(e.ShowItemId)) ? (this.SetUiActive(!0); i = this.GetText(0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Name); i = this.GetText(1), LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Type); i = this.GetText(2), LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Desc, ...t.DescParams); i = this.GetText(8), LguiUtil_1.LguiUtil.SetLocalTextNew(i, "RoverRogue_ItemDurationOutGame", t.RoomPassedRequired); i.SetUIActive(2 === t.Classify); i = ModelManager_1.ModelManager.RoverlikeModel.Gold ?? 0; this.XUv?.Refresh(e; this.YUv, i); this.GetItem(3)?.SetUIActive(!e.IsBought)) : this.SetUiActive(!1)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIText], [8, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        this.m8t = new ButtonItem_1.ButtonItem(this.GetItem(3));
        this.XUv = new RoverlikeGameShopCostItem_1.RoverlikeGameShopCostItem, await this.XUv.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        var e = {
            UiText: this.GetText(2),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnStart()
    {
        this.m8t?.SetFunction(this.p5t)
    }
    OnBeforeDestroy()
    {
        this.Mke = void 0
    }
}
exports.RoverlikeGameShopInfoItem = RoverlikeGameShopInfoItem;
//# sourceMappingURL=RoverlikeGameShopInfoItem.js.map
