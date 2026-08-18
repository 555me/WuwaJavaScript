"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerVariationShareView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
TowerData_1 = require("../TowerData");
TowerVariationShareTeamItem_1 = require("./TowerVariationShareTeamItem");
class TowerVariationShareView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.cYv = void 0;
        this.dYv = void 0;
        this.mYv = void 0;
        this.gYv = () => new TowerVariationShareTeamItem_1.TowerVariationShareTeamItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIText], [8, UE.UIText], [7, UE.UIItem], [9, UE.UIVerticalLayout], [10, UE.UIItem], [11, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.cYv = new TowerVariationShareTeamItem_1.TowerVariationShareTeamItem, await this.cYv.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.dYv = new TowerVariationShareTeamItem_1.TowerVariationShareTeamItem, await this.dYv.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    OnStart()
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "InstanceDungeonTitle_31_CommonText");
        var e = ModelManager_1.ModelManager.TowerModel.GetDifficultyMaxStars(TowerData_1.VARIATION_RISK_DIFFICULTY);
        a = ModelManager_1.ModelManager.TowerModel.GetDifficultyAllStars(TowerData_1.VARIATION_RISK_DIFFICULTY);
        e = (this.GetText(2).SetText(e.toString()); this.GetText(3).SetText("/" + a.toString()), ModelManager_1.ModelManager.TowerModel.GetDifficultyAllAreaFirstFloor(TowerData_1.VARIATION_RISK_DIFFICULTY));
        a = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e[0]);
        i = ModelManager_1.ModelManager.TowerModel.GetAreaStars(a.Difficulty, a.AreaNum);
        i = (this.GetText(4).SetText(i.toString()), ModelManager_1.ModelManager.TowerModel.GetDifficultyAreaAllFloor(a.Difficulty, a.AreaNum));
        a = (this.cYv.Refresh(i[i.length - 1], !0, 0), ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e[2]));
        i = ModelManager_1.ModelManager.TowerModel.GetAreaStars(a.Difficulty, a.AreaNum);
        i = (this.GetText(6).SetText(i.toString()), ModelManager_1.ModelManager.TowerModel.GetDifficultyAreaAllFloor(a.Difficulty, a.AreaNum));
        a = (this.dYv.Refresh(i[i.length - 1], !0, 0), ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(e[1]));
        i = ModelManager_1.ModelManager.TowerModel.GetAreaStars(a.Difficulty, a.AreaNum);
        e = (this.GetText(8).SetText(i.toString()); this.mYv = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9); this.gYv), ModelManager_1.ModelManager.TowerModel.GetDifficultyAreaAllFloor(a.Difficulty, a.AreaNum));
        this.mYv.RefreshByData(e);
        let r = !0;
        for (const t of e)
            if (0 < ModelManager_1.ModelManager.TowerModel.GetFloorFormation(t).length)
            {
                r = !1;
                break
            } this.mYv.GetRootUiItem().SetUIActive(!r);
        this.GetItem(11).SetUIActive(r)
    }
}
exports.TowerVariationShareView = TowerVariationShareView;
//# sourceMappingURL=TowerVariationShareView.js.map
