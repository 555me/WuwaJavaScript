"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerFormationPresetsTeamItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
FormationController_1 = require("../../Formation/Controller/FormationController");
FormationData_1 = require("../../Formation/Model/Data/FormationData");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
TowerFormationRoleTeamItem_1 = require("./TowerFormationRoleTeamItem");
class TowerFormationPresetsTeamItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Ea_ = void 0;
        this.Ia_ = void 0;
        this.TeamSelectCallBack = void 0;
        this.ba_ = () =>
        {
            var e = new TowerFormationRoleTeamItem_1.TowerFormationRoleTeamItem;
            return e.OnClickCallback = this.TeamSelectCallBack, e
        };
        this.bZc = () =>
        {
            FormationController_1.FormationController.OpenFormationView(!1)
        }
    }
    async Init(e)
    {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.bZc]]
    }
    OnStart()
    {
        this.Ea_ = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.ba_; this.GetItem(1).GetOwner())
    }
    Refresh()
    {
        this.Ia_ = this.xoS();
        this.Ea_?.SelectGridProxy(-1);
        this.Ea_?.RefreshByData(this.Ia_)
    }
    RefreshRoleSelectState()
    {
        this.Ea_?.GetScrollItemList().forEach(e =>
        {
            e.RefreshRoleState()
        })
    }
    xoS()
    {
        var r = [];
        t = ConfigManager_1.ConfigManager.FormationConfig.GetMaxFormationId();
        for (let e = 1; e <= t; e++)
        {
            var o = ModelManager_1.ModelManager.FormationModel.GetFormationData(e);
            r.push(o ?? new FormationData_1.FormationData(e))
        }
        return r
    }
    OnBeforeDestroy()
    {
        this.Ea_ = void 0
    }
}
exports.TowerFormationPresetsTeamItem = TowerFormationPresetsTeamItem;
//# sourceMappingURL=TowerFormationPresetsTeamItem.js.map
