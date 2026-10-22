"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootTipsView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeLootTipsIconItem_1 = require("./Item/RoverlikeLootTipsIconItem");
RoverlikeLootTipsStarItem_1 = require("./Item/RoverlikeLootTipsStarItem");
class RoverlikeLootTipsView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Amy = void 0;
        this.Umy = void 0;
        this.DOt = void 0;
        this.IFc = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.OpenGameInfoView("RoverlikeDetailRoleTabView")
        };
        this.zbe = () => new RoverlikeLootTipsStarItem_1.RoverlikeLootTipsStarItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIHorizontalLayout], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent]];
        this.BtnBindInfo = [[5;
this.IFc]]
    }
    async OnBeforeStartAsync()
    {
        this.DOt = new RoverlikeLootTipsIconItem_1.RoverlikeLootTipsIconItem, await this.DOt.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    OnStart()
    {
        var e = this.GetItem(3).GetOwner();
        this.Amy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.zbe, e);
        this.Umy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2); this.zbe, e)
    }
    OnBeforeShow()
    {
        var e = this.OpenParam;
        e && this.C4e(e)
    }
    OnFinishShow()
    {
        this.CloseMe()
    }
    C4e(e)
    {
        var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetLootConfig(e.ConfigId);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Name); this.DOt?.Refresh(i.Icon); this.Amy?.RefreshByData(this.xmy(e.LootLv - 1, i.MaxLevel)); this.Umy?.RefreshByData(this.xmy(e.LootLv, i.MaxLevel)))
    }
    xmy(e, i)
    {
        var t = Math.max(0, e);
        r = [];
        for (let e = 0; e < i; e++) r.push(e < t);
        return r
    }
}
exports.RoverlikeLootTipsView = RoverlikeLootTipsView;
//# sourceMappingURL=RoverlikeLootTipsView.js.map
