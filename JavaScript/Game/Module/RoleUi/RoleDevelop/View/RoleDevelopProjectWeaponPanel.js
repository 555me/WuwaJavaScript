"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevelopProjectWeaponPanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleDevelopProjectBasePanel_1 = require("./RoleDevelopProjectBasePanel");
RoleDevelopProjectWeaponDevItem_1 = require("./RoleDevelopProjectWeaponDevItem");
RoleDevelopProjectWeaponRecommendItem_1 = require("./RoleDevelopProjectWeaponRecommendItem");
class RoleDevelopProjectWeaponPanel extends RoleDevelopProjectBasePanel_1.RoleDevelopProjectBasePanel
{
    constructor()
    {
        super(...arguments);
        this.KVp = void 0;
        this.gSd = void 0;
        this.CSd = void 0;
        this.M7e = () =>
        {
            this.KVp = 1 === this.KVp ? 2 : 1;
            this.XVp()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.gSd = new RoleDevelopProjectWeaponDevItem_1.RoleDevelopProjectWeaponDevItem, await this.gSd.CreateByActorAsync(this.GetItem(0).GetOwner());
        this.gSd.SetClickSwitchCallback(this.M7e);
        this.CSd = new RoleDevelopProjectWeaponRecommendItem_1.RoleDevelopProjectWeaponRecommendItem, await this.CSd.CreateByActorAsync(this.GetItem(1).GetOwner());
        this.CSd.SetClickSwitchCallback(this.M7e)
    }
    OnCommonItemCountAnyChange(e)
    {
        this.gSd.OnCommonItemCountAnyChange(e)
    }
    OnRefreshView(e)
    {
        this.YVp(e);
        this.XVp()
    }
    YVp(e = !1)
    {
        void 0 !== this.KVp && !e || ((e = this.Data.GetDevelopRoleData().GetWeaponInstance()) && !ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(e) ? this.KVp = 2 : this.KVp = 1)
    }
    XVp()
    {
        var e = this.Data;
        this.gSd.SetUiActive(1 === this.KVp);
        this.CSd.SetUiActive(2 === this.KVp), (1 === this.KVp ? this.gSd : this.CSd).RefreshByData(e)
    }
}
exports.RoleDevelopProjectWeaponPanel = RoleDevelopProjectWeaponPanel;
//# sourceMappingURL=RoleDevelopProjectWeaponPanel.js.map
