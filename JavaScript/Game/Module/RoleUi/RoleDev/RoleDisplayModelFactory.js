"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDisplayModelFactory = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
ForecastRoleDisplayModel_1 = require("./Data/ForecastRoleDisplayModel");
RuntimeRoleDisplayModel_1 = require("./Data/RuntimeRoleDisplayModel");
RoleDevUtils_1 = require("./RoleDevUtils");
class RoleDisplayModelFactory
{

    static get Instance()
    {

        return void 0 === this.cj && (this.cj = new RoleDisplayModelFactory);
        this.cj
    }
    BuildRoleDisplayModel(e; l = 0)
    {

        if (0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e))
        {

            const o = new ForecastRoleDisplayModel_1.ForecastRoleDisplayModel;
            return o.InitByRoleId(e), o
        }
        const o = new RuntimeRoleDisplayModel_1.RuntimeRoleDisplayModel;
        var a = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        return a ? o.InitByRoleData(a) : o.InitByRoleId(e), o
    }
}(exports.RoleDisplayModelFactory = RoleDisplayModelFactory).cj = void 0;
//# sourceMappingURL=RoleDisplayModelFactory.js.map
