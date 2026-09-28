"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerCurrentTeamRolePanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../Ui/UiManager");
FormationDefine_1 = require("../../Formation/FormationDefine");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
TowerController_1 = require("../TowerController");
TowerCurrentTeamRoleItem_1 = require("./TowerCurrentTeamRoleItem");
class TowerCurrentTeamRolePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.tFe = void 0;
        this.nFe = () =>
        {
            return new TowerCurrentTeamRoleItem_1.TowerCurrentTeamRoleItem
        };
        this.it0 = () =>
        {
            TowerController_1.TowerController.TowerFormationRecommendRequest(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor).finally(() =>
            {
                UiManager_1.UiManager.OpenView("TowerRecommendView")
            })
        }
    }
    async Init(e)
    {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIButtonComponent]];
        this.BtnBindInfo = [[2;
this.it0]]
    }
    OnStart()
    {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.nFe);
        this.Refresh()
    }
    Refresh()
    {
        var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        r = new Array(FormationDefine_1.FORMATION_MAX_SLOT_COUNT).fill(0);
        for (const o of [...e.keys()].sort((e, r) => e - r)) o < 1 || o > FormationDefine_1.FORMATION_MAX_SLOT_COUNT || (r[o - 1] = e.get(o).GetDataId());
        this.tFe.RefreshByData(r)
    }
    OnBeforeDestroy()
    {
        this.tFe = void 0
    }
}
exports.TowerCurrentTeamRolePanel = TowerCurrentTeamRolePanel;
//# sourceMappingURL=TowerCurrentTeamRolePanel.js.map
