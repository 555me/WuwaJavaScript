"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class RoleDevModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.byd = [];
        this.G7d = 0;
        this.STg = ""
    }
    get Version()
    {

        return this.STg
    }
    set Version(e)
    {

        this.STg = e
    }
    UpdateRoleDevConfig(e)
    {

        var t = e.omd;
        t = (t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevProsListConfig(t), e.RFd && this.UpdateDevTargetRoleId(e.RFd), e.TIg);
        t && 0 < t.length && ConfigManager_1.ConfigManager.RoleDevConfig.UpdateDevPropsProjectConfig(t), e.K7n && (this.STg = e.K7n)
    }
    UpdateDevTargetRoleId(e)
    {

        this.G7d = e
    }
    get DevTargetRoleId()
    {

        return this.G7d
    }
    GetRoleDevPropsConfig(t)
    {

        return ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig().find(e => e.Id === t)
    }
    get IsConfigDataInitialized()
    {

        return 0 < ConfigManager_1.ConfigManager.RoleDevConfig.GetAllRoleDevProsListConfig().length
    }
    get HotRoleDataList()
    {

        return this.byd
    }
}
exports.RoleDevModel = RoleDevModel;
//# sourceMappingURL=RoleDevModel.js.map
