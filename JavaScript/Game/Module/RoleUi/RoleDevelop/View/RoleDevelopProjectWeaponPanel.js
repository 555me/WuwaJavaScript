"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectWeaponPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleDevelopProjectBasePanel_1 = require("./RoleDevelopProjectBasePanel"),
    RoleDevelopProjectWeaponDevItem_1 = require("./RoleDevelopProjectWeaponDevItem"),
    RoleDevelopProjectWeaponRecommendItem_1 = require("./RoleDevelopProjectWeaponRecommendItem");
class RoleDevelopProjectWeaponPanel extends RoleDevelopProjectBasePanel_1.RoleDevelopProjectBasePanel {
    constructor() {
        super(...arguments), this.VVp = void 0, this.HVp = 0, this.gSd = void 0, this.CSd = void 0, this.M7e =
        () => {
            this.VVp = 1 === this.VVp ? 2 : 1, this.jVp()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.gSd = new RoleDevelopProjectWeaponDevItem_1.RoleDevelopProjectWeaponDevItem, await this.gSd
            .CreateByActorAsync(this.GetItem(0)
                .GetOwner()), this.gSd.SetClickSwitchCallback(this.M7e), this.CSd =
            new RoleDevelopProjectWeaponRecommendItem_1.RoleDevelopProjectWeaponRecommendItem, await this.CSd
            .CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.CSd.SetClickSwitchCallback(this.M7e)
    }
    OnCommonItemCountAnyChange(e) {
        this.gSd.OnCommonItemCountAnyChange(e)
    }
    OnRefreshView(e) {
        var t = this.Data.GetId();
        t === this.HVp && !e || (this.HVp = t, this.$Vp(), this.jVp())
    }
    $Vp() {
        var e = this.Data.GetDevelopRoleData()
            .GetWeaponInstance();
        e && !ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(e) ? this.VVp = 2 : this.VVp = 1
    }
    jVp() {
        var e = this.Data;
        this.gSd.SetUiActive(1 === this.VVp), this.CSd.SetUiActive(2 === this.VVp), (1 === this.VVp ? this.gSd :
                this.CSd)
            .RefreshByData(e)
    }
}
exports.RoleDevelopProjectWeaponPanel = RoleDevelopProjectWeaponPanel;
//# sourceMappingURL=RoleDevelopProjectWeaponPanel.js.map
