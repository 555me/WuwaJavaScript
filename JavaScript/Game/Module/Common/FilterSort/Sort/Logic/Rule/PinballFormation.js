"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballFormationSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CommonSort_1 = require("./CommonSort");
class PinballFormationSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.KDt = (r, e, n) =>
        {

            var o = ModelManager_1.ModelManager.PinballModel.GetSelectRoleFormationNumber(r);
            a = ModelManager_1.ModelManager.PinballModel.GetSelectRoleFormationNumber(e);
            t = 0 !== o;
            M = 0 !== a;
            if (t || M)
            {

                if (t == M) return o - a;
                {

                    const i = (M ? 1 : 0) - (t ? 1 : 0);
                    return i
                }
            }
            o = ModelManager_1.ModelManager.PinballModel.IsRecommendRole(r) ? 1 : 0;
            a = ModelManager_1.ModelManager.PinballModel.IsRecommendRole(e) ? 1 : 0;
            if (o != a)
            {

                const i = o - a;
                return i * (n ? 1 : -1)
            }
            M = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(r).RoleId;
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(M).QualityId;
            o = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e).RoleId;
            a = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o).QualityId;
            if (t !== a)
            {

                const i = t - a;
                return i * (n ? 1 : -1)
            }
            M = ModelManager_1.ModelManager.PinballModel.GetRoleLevel(r);
            o = ModelManager_1.ModelManager.PinballModel.GetRoleLevel(e);
            if (M !== o)
            {

                const i = o - M;
                return i * (n ? 1 : -1)
            }
            const i = r - e;
            return i * (n ? 1 : -1)
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.KDt)
    }
}
exports.PinballFormationSort = PinballFormationSort;
//# sourceMappingURL=PinballFormation.js.map
