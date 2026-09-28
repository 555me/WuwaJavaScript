"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotographConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FightPhotoFrameStyleAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoFrameStyleAll");
FightPhotoFrameStyleById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoFrameStyleById");
FightPhotoOptionAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoOptionAll");
FightPhotoSetupAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoSetupAll");
FightPhotoSetupById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoSetupById");
FightPhotoTabAll_1 = require("../../../Core/Define/ConfigQuery/FightPhotoTabAll");
FightPhotoTabById_1 = require("../../../Core/Define/ConfigQuery/FightPhotoTabById");
PhotoDropDownBySetupType_1 = require("../../../Core/Define/ConfigQuery/PhotoDropDownBySetupType");
PhotoExpressionByGender_1 = require("../../../Core/Define/ConfigQuery/PhotoExpressionByGender");
PhotoFilterAll_1 = require("../../../Core/Define/ConfigQuery/PhotoFilterAll");
PhotoFilterById_1 = require("../../../Core/Define/ConfigQuery/PhotoFilterById");
PhotoLightById_1 = require("../../../Core/Define/ConfigQuery/PhotoLightById");
PhotoModeById_1 = require("../../../Core/Define/ConfigQuery/PhotoModeById");
PhotoModeByType_1 = require("../../../Core/Define/ConfigQuery/PhotoModeByType");
PhotoMontageById_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageById");
PhotoMontageByRoleIdAndSort_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageByRoleIdAndSort");
PhotoMontageBySkinIdAndMainAnimInstanceType_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageBySkinIdAndMainAnimInstanceType");
PhotoMontageBySkinIdAndMorph_1 = require("../../../Core/Define/ConfigQuery/PhotoMontageBySkinIdAndMorph");
PhotoSelfieMontageByGender_1 = require("../../../Core/Define/ConfigQuery/PhotoSelfieMontageByGender");
PhotoSetupAll_1 = require("../../../Core/Define/ConfigQuery/PhotoSetupAll");
PhotoSetupById_1 = require("../../../Core/Define/ConfigQuery/PhotoSetupById");
PhotoSetupByValueType_1 = require("../../../Core/Define/ConfigQuery/PhotoSetupByValueType");
PhotoSubTabAll_1 = require("../../../Core/Define/ConfigQuery/PhotoSubTabAll");
PhotoSubTabById_1 = require("../../../Core/Define/ConfigQuery/PhotoSubTabById");
PhotoTabAll_1 = require("../../../Core/Define/ConfigQuery/PhotoTabAll");
PhotoTabById_1 = require("../../../Core/Define/ConfigQuery/PhotoTabById");
PhotoTabByType_1 = require("../../../Core/Define/ConfigQuery/PhotoTabByType");
PhotoTemplateByGroupId_1 = require("../../../Core/Define/ConfigQuery/PhotoTemplateByGroupId");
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
    GetPhotoMontageConfigListBySkinIdAndMorph(e, o)
    {
        return PhotoMontageBySkinIdAndMorph_1.configPhotoMontageBySkinIdAndMorph.GetConfigList(e, o)
    }
    GetPhotoMontageConfigByRoleId(e, o)
    {
        return PhotoMontageByRoleIdAndSort_1.configPhotoMontageByRoleIdAndSort.GetConfigList(e, o)
    }
    GetPhotoSetupConfig(e)
    {
        return PhotoSetupByValueType_1.configPhotoSetupByValueType.GetConfig(e)
    }
    GetPhotoSetupConfigById(e)
    {
        return PhotoSetupById_1.configPhotoSetupById.GetConfig(e)
    }
    GetAllPhotoSetupConfig()
    {
        return PhotoSetupAll_1.configPhotoSetupAll.GetConfigList()
    }
    GetOldPhotoSetupConfigList()
    {
        var e = [];
        o = CommonParamById_1.configCommonParamById.GetIntArrayConfig("OldPhotoSetupList");
        if (o)
            for (const r of o)
            {
                var t = this.GetPhotoSetupConfigById(r);
                t && e.push(t)
            }
        return e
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
        Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "在UiCameraFightPhotographSettings表里未找到对应数据", ["handleName", e])
    }
    GetPhotoDropDownDataList(e)
    {
        return PhotoDropDownBySetupType_1.configPhotoDropDownBySetupType.GetConfigList(e)
    }
    GetAllPhotoTabConfig()
    {
        return PhotoTabAll_1.configPhotoTabAll.GetConfigList()
    }
    GetPhotoTabConfigById(e)
    {
        return PhotoTabById_1.configPhotoTabById.GetConfig(e)
    }
    GetPhotoTabConfigByType(e)
    {
        return PhotoTabByType_1.configPhotoTabByType.GetConfig(e)
    }
    GetPhotoModeConfigByType(e)
    {
        return PhotoModeByType_1.configPhotoModeByType.GetConfig(e)
    }
    GetPhotoModeConfigById(e)
    {
        return PhotoModeById_1.configPhotoModeById.GetConfig(e)
    }
    GetPhotoModeIdByType(e)
    {
        var o = this.GetPhotoModeConfigByType(e);
        return o ? o.Id : (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "PhotoMode表里找不到该相机模式类型", ["Type", e]), 0)
    }
    GetPhotoModeTypeById(e)
    {
        var o = this.GetPhotoModeConfigById(e);
        if (o)
        {
            o = o.Type;
            if (!(o < 0 || 3 < o)) return o;
            Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "PhotoMode表配的模式类型不在枚举内", ["Id", e], ["Type", o])
        }
    }
    IsTabBanned(e, o)
    {
        return !(o <= 0) && (this.GetPhotoModeConfigByType(e)?.BanTabList.includes(o) ?? !1)
    }
    IsSubTabBanned(e, o)
    {
        return !(o <= 0) && (this.GetPhotoModeConfigByType(e)?.BanSubTabList.includes(o) ?? !1)
    }
    GetModeCollisionRadius(e, o)
    {
        e = this.GetPhotoModeConfigByType(e);
        return e ? 0 < e.CollisionRadius ? e.CollisionRadius : o + e.CollisionRadiusOffset : o
    }
    GetPhotoTemplateListByGroupId(e)
    {
        return PhotoTemplateByGroupId_1.configPhotoTemplateByGroupId.GetConfigList(e)
    }
    GetAllPhotoSubTabConfig()
    {
        return PhotoSubTabAll_1.configPhotoSubTabAll.GetConfigList()
    }
    GetPhotoSubTabConfigById(e)
    {
        return PhotoSubTabById_1.configPhotoSubTabById.GetConfig(e)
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
    GetDefaultPhotoLight()
    {
        return PhotoLightById_1.configPhotoLightById.GetConfig(PhotographDefine_1.DEFAULT_PHOTO_LIGHT_ID)
    }
    GetPhotoSelfieMontageListByGender(e)
    {
        return [...PhotoSelfieMontageByGender_1.configPhotoSelfieMontageByGender.GetConfigList(e) ?? []]
    }
    GetPhotoExpressionListByGender(e)
    {
        return [...PhotoExpressionByGender_1.configPhotoExpressionByGender.GetConfigList(e) ?? []]
    }
}
exports.PhotographConfig = PhotographConfig;
//# sourceMappingURL=PhotographConfig.js.map
