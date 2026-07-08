"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotographConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
FightPhotoFrameStyleAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoFrameStyleAll");
FightPhotoFrameStyleById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoFrameStyleById");
FightPhotoOptionAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoOptionAll");
FightPhotoSetupAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoSetupAll");
FightPhotoSetupById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoSetupById");
FightPhotoTabAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoTabAll");
FightPhotoTabById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoTabById");
PhotoDropDownBySetupType_1 = require("../../../Core/Define/ConfigQuery/PhotoDropDownBySetupType");
PhotoFilterAll_1 = require("../../../Core/Define/ConfigQuery/PhotoFilterAll");
PhotoFilterById_1 = require("../../../Core/Define/ConfigQuery/PhotoFilterById");
PhotoMontageById_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageById");
PhotoMontageByRoleIdAndSort_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageByRoleIdAndSort");
PhotoMontageBySkinIdAndMainAnimInstanceType_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageBySkinIdAndMainAnimInstanceType");
PhotoSetupAll_1 = require("../../../Core/Define/ConfigQuery/PhotoSetupAll");
PhotoSetupByValueType_1 = require("../../../Core/Define/ConfigQuery/PhotoSetupByValueType");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
PhotographDefine_1 = require("./PhotographDefine");
class PhotographConfig extends ConfigBase_1.ConfigBase
{
    GetPhotoMontageConfig(e)
    {
        return PhotoMontageById_1.configPhotoMontageById.GetConfig(e)
    }
    GetPhotoMontageConfigListBySkinIdAndMainAnim(e, o)
    {
        return PhotoMontageBySkinIdAndMainAnimInstanceType_1.configPhotoMontageBySkinIdAndMainAnimInstanceType.GetConfigList(e, o)
    }
    GetPhotoMontageConfigByRoleId(e, o)
    {
        return PhotoMontageByRoleIdAndSort_1.configPhotoMontageByRoleIdAndSort.GetConfigList(e, o)
    }
    GetPhotoSetupConfig(e)
    {
        return PhotoSetupByValueType_1.configPhotoSetupByValueType.GetConfig(e)
    }
    GetAllPhotoSetupConfig()
    {
        return PhotoSetupAll_1.configPhotoSetupAll.GetConfigList()
    }
    GetDepthDistanceDefaultValue()
    {
        var e = this.GetPhotoSetupConfig(4);
        return e ? e.ValueRange[2] : PhotographDefine_1.DEFAULT_FOCAL_LENTGH
    }
    GetDepthOfFieldRadiusDefaultValue()
    {
        var e = this.GetPhotoSetupConfig(5);
        return e ? e.ValueRange[2] : PhotographDefine_1.DEFAULT_APERTURE
    }
    GetAllPhotoFilterConfig()
    {
        return PhotoFilterAll_1.configPhotoFilterAll.GetConfigList()
    }
    GetPhotoFilterConfigById(e)
    {
        return PhotoFilterById_1.configPhotoFilterById.GetConfig(e)
    }
    GetAllFightPhotoOptionConfig()
    {
        return FightPhotoOptionAll_1.configFightPhotoOptionAll.GetConfigList()
    }
    GetUiCameraFightPhotographConfig(e)
    {
        var o = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(26, e);
        if (o) return o;
        Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "在UiCameraFightPhotographSettings表里未找到对应数据", ["handleName", e])
    }
    GetPhotoDropDownDataList(e)
    {
        return PhotoDropDownBySetupType_1.configPhotoDropDownBySetupType.GetConfigList(e)
    }
    GetAllFightPhotoTabConfig()
    {
        return FightPhotoTabAll_1.configFightPhotoTabAll.GetConfigList()
    }
    GetFightPhotoTabConfigById(e)
    {
        return FightPhotoTabById_1.configFightPhotoTabById.GetConfig(e)
    }
    GetAllFightPhotoSetupConfig()
    {
        return FightPhotoSetupAll_1.configFightPhotoSetupAll.GetConfigList()
    }
    GetFightPhotoSetupConfigById(e)
    {
        return FightPhotoSetupById_1.configFightPhotoSetupById.GetConfig(e)
    }
    GetAllFightPhotoFrameStyleConfig()
    {
        var e = FightPhotoFrameStyleAll_1.configFightPhotoFrameStyleAll.GetConfigList();
        if (e) return [...e].sort((e, o) => e.SortId !== o.SortId ? e.SortId - o.SortId : e.Id - o.Id)
    }
    GetFightPhotoFrameStyleConfigById(e)
    {
        return FightPhotoFrameStyleById_1.configFightPhotoFrameStyleById.GetConfig(e)
    }
}
exports.PhotographConfig = PhotographConfig;
//# sourceMappingURL=PhotographConfig.js.map
