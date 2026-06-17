"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DrinksConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
DrinksBatchingAll_1 = require("../../../../Core/Define/ConfigQuery/DrinksBatchingAll");
DrinksBatchingById_1 = require("../../../../Core/Define/ConfigQuery/DrinksBatchingById");
DrinksDialogById_1 = require("../../../../Core/Define/ConfigQuery/DrinksDialogById");
DrinksDrinkBaseAll_1 = require("../../../../Core/Define/ConfigQuery/DrinksDrinkBaseAll");
DrinksDrinkBaseById_1 = require("../../../../Core/Define/ConfigQuery/DrinksDrinkBaseById");
DrinksDrinkMixAll_1 = require("../../../../Core/Define/ConfigQuery/DrinksDrinkMixAll");
DrinksDrinkMixById_1 = require("../../../../Core/Define/ConfigQuery/DrinksDrinkMixById");
DrinksFlavorRangeByGroupId_1 = require("../../../../Core/Define/ConfigQuery/DrinksFlavorRangeByGroupId");
DrinksFlavorRangeById_1 = require("../../../../Core/Define/ConfigQuery/DrinksFlavorRangeById");
DrinksFlavorTypeById_1 = require("../../../../Core/Define/ConfigQuery/DrinksFlavorTypeById");
DrinksOrnamentAll_1 = require("../../../../Core/Define/ConfigQuery/DrinksOrnamentAll");
DrinksOrnamentById_1 = require("../../../../Core/Define/ConfigQuery/DrinksOrnamentById");
DrinksParamById_1 = require("../../../../Core/Define/ConfigQuery/DrinksParamById");
DrinksRequireListById_1 = require("../../../../Core/Define/ConfigQuery/DrinksRequireListById");
DrinksRequireListByRoleId_1 = require("../../../../Core/Define/ConfigQuery/DrinksRequireListByRoleId");
DrinksRoleInviteAll_1 = require("../../../../Core/Define/ConfigQuery/DrinksRoleInviteAll");
DrinksRoleInviteById_1 = require("../../../../Core/Define/ConfigQuery/DrinksRoleInviteById");
DrinksRoleLikeDrinkById_1 = require("../../../../Core/Define/ConfigQuery/DrinksRoleLikeDrinkById");
DrinksStepConfigById_1 = require("../../../../Core/Define/ConfigQuery/DrinksStepConfigById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class DrinksConfig extends ConfigBase_1.ConfigBase
{

    GetDrinkBase(r)
    {

        var i = DrinksDrinkBaseById_1.configDrinksDrinkBaseById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksDrinkBase表无效id", ["id", r])
    }
    GetAllDrinkBase()
    {

        var r = DrinksDrinkBaseAll_1.configDrinksDrinkBaseAll.GetConfigList();
        return void 0 === r ? [] : r
    }
    GetBatching(r)
    {

        var i = DrinksBatchingById_1.configDrinksBatchingById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksBatching表无效id", ["id", r])
    }
    GetAllBatching()
    {

        var r = DrinksBatchingAll_1.configDrinksBatchingAll.GetConfigList();
        return void 0 === r ? [] : r
    }
    GetOrnament(r)
    {

        var i = DrinksOrnamentById_1.configDrinksOrnamentById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksOrnament表无效id", ["id", r])
    }
    GetAllOrnament()
    {

        var r = DrinksOrnamentAll_1.configDrinksOrnamentAll.GetConfigList();
        return void 0 === r ? [] : r
    }
    GetRequireList(r)
    {

        var i = DrinksRequireListById_1.configDrinksRequireListById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksRequireList表无效id", ["id", r])
    }
    GetRoleLikeDrink(r)
    {

        var i = DrinksRoleLikeDrinkById_1.configDrinksRoleLikeDrinkById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksRoleLikeDrink表无效id", ["id", r])
    }
    GetFlavorRange(r)
    {

        var i = DrinksFlavorRangeById_1.configDrinksFlavorRangeById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksFlavorRange表无效id", ["id", r])
    }
    GetFlavorRangeGroup(r)
    {

        var i = DrinksFlavorRangeByGroupId_1.configDrinksFlavorRangeByGroupId.GetConfigList(r);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksFlavorRange表无效Group", ["Group", r]), []) : i
    }
    GetFlavorType(r)
    {

        var i = DrinksFlavorTypeById_1.configDrinksFlavorTypeById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksFlavorType表无效id", ["id", r])
    }
    GetDrinkMix(r)
    {

        var i = DrinksDrinkMixById_1.configDrinksDrinkMixById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksDrinkMix表无效id", ["id", r])
    }
    GetAllMix()
    {

        var r = DrinksDrinkMixAll_1.configDrinksDrinkMixAll.GetConfigList();
        return void 0 === r ? (Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksDrinkMix表无效"), []) : r
    }
    GetRequireListByRole(r)
    {

        var i = DrinksRequireListByRoleId_1.configDrinksRequireListByRoleId.GetConfigList(r);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksRequireList表无效role", ["role", r]), []) : i
    }
    GetStepConfig(r)
    {

        var i = DrinksStepConfigById_1.configDrinksStepConfigById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksStepConfig表无效role", ["step", r])
    }
    GetInviteConfig(r)
    {

        var i = DrinksRoleInviteById_1.configDrinksRoleInviteById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksRoleInvite表无效id", ["configId", r])
    }
    GetInviteConfigByRole(r)
    {

        for (const i of this.GetAllInvite())
            if (i.RoleId === r) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksRoleInvite表无效roleId", ["roleId", r])
    }
    GetAllInvite()
    {

        var r = DrinksRoleInviteAll_1.configDrinksRoleInviteAll.GetConfigList();
        return r || []
    }
    GetDialog(r)
    {

        var i = DrinksDialogById_1.configDrinksDialogById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksDialog表无效id", ["id", r])
    }
    GetParam(r)
    {

        var i = DrinksParamById_1.configDrinksParamById.GetConfig(r);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("Drinks", 77, "DrinksParam表无效id", ["id", r])
    }
    GetFlavorMax()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("DrinksFlavorMax") ?? 10
    }
    GetQTETimeLimit()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("DrinksQTETimeLimit") ?? 9e3
    }
    GetQTESpeed()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("DrinksQTETimeSpeed") ?? 1500
    }
    GetQTESeqTime()
    {

        return CommonParamById_1.configCommonParamById.GetIntConfig("DrinksQTESeqTime") ?? 500
    }
    GetNeedHideNpcId()
    {

        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("DrinksNPCEntity") ?? []
    }
}
exports.DrinksConfig = DrinksConfig;
//# sourceMappingURL=DrinksConfig.js.map
