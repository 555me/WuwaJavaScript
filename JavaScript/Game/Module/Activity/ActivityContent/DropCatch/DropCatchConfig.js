"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchConfig = void 0;
const DropCatchDropItemAll_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchDropItemAll");
DropCatchDropItemById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchDropItemById");
DropCatchDropPoolById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchDropPoolById");
DropCatchGameplayByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchGameplayByActivityId");
DropCatchGameplayById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchGameplayById");
DropCatchRewardById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchRewardById");
DropCatchRoleAll_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchRoleAll");
DropCatchRoleBookAll_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchRoleBookAll");
DropCatchRoleBookById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchRoleBookById");
DropCatchRoleById_1 = require("../../../../../Core/Define/ConfigQuery/DropCatchRoleById");
ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase");
class DropCatchConfig extends ConfigBase_1.ConfigBase
{

    GetDropCatchGameplayByActivityId(e)
    {

        return DropCatchGameplayByActivityId_1.configDropCatchGameplayByActivityId.GetConfigList(e)
    }
    GetAllDropCatchRole()
    {

        return DropCatchRoleAll_1.configDropCatchRoleAll.GetConfigList()
    }
    GetDropCatchGameplayById(e)
    {

        return DropCatchGameplayById_1.configDropCatchGameplayById.GetConfig(e)
    }
    GetDropCatchRoleById(e)
    {

        return DropCatchRoleById_1.configDropCatchRoleById.GetConfig(e)
    }
    GetDropCatchDropItemById(e)
    {

        return DropCatchDropItemById_1.configDropCatchDropItemById.GetConfig(e)
    }
    GetAllDropItemConfig()
    {

        return DropCatchDropItemAll_1.configDropCatchDropItemAll.GetConfigList()
    }
    GetDropCatchDropPoolById(e)
    {

        return DropCatchDropPoolById_1.configDropCatchDropPoolById.GetConfig(e)
    }
    GetDropCatchRewardById(e)
    {

        return DropCatchRewardById_1.configDropCatchRewardById.GetConfig(e)
    }
    GetTargetRoleLevelInfo(e, o)
    {

        e = this.GetDropCatchGameplayByActivityId(e);
        if (e) return e.find(e => e.RoleId === o && 0 < e.ActivityId)
    }
    GetDropCatchRoleBookAll()
    {

        return DropCatchRoleBookAll_1.configDropCatchRoleBookAll.GetConfigList()
    }
    GetDropCatchRoleBookById(e)
    {

        return DropCatchRoleBookById_1.configDropCatchRoleBookById.GetConfig(e)
    }
}
exports.DropCatchConfig = DropCatchConfig;
//# sourceMappingURL=DropCatchConfig.js.map
