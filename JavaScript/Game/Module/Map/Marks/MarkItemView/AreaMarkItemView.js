"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AreaMarkItemView = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
AreaByDeliveryMarkId_1 = require("../../../../../Core/Define/ConfigQuery/AreaByDeliveryMarkId");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
ConfigMarkItemView_1 = require("./ConfigMarkItemView");
LEVEL_TWO_SIZE = 48;
LEVEL_TREE_SIZE = 36;
class AreaMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView
{

    constructor(e)
    {

        super(e)
    }
    OnViewRefresh()
    {

        this.SetNameText()
    }
    SetNameText()
    {

        var i = AreaByDeliveryMarkId_1.configAreaByDeliveryMarkId.GetConfig(this.Holder.MarkId);
        if (i)
        {

            var o = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(i.AreaId);
            t = this.Holder.MarkConfig.MarkTitle;
            let e = LEVEL_TREE_SIZE;
            r = "";
            a = "SmallAreaName";
            var n = CommonParamById_1.configCommonParamById.GetIntArrayConfig("MapAreaMarkDisableExploreDungeonList") ?? [];
            2 !== i.Level || i.IsDisableInExplore || n.includes(ModelManager_1.ModelManager.CreatureModel.GetInstanceId()) || (i = o?.GetProgress()?.toString() ?? "0"; r = o?.IsReachMaxProgress ? StringUtils_1.StringUtils.Format("<color=#ffd12f>{

                    0
                } % < /color>",i):StringUtils_1.StringUtils.Format("{

                0
            } % ",i);
            e = LEVEL_TWO_SIZE;
            a = "BigAreaName");
        this.MarkItemNameHandle.SetName(
        {

            FormatStr: a,
            Name: t,
            Progress: r,
            FontSize: e
        });
        this.MarkItemNameHandle.SetVisible(!0)
    }
    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 63, "缺少区域配置", ["标记id";
this.Holder.MarkId.toString()]);
    this.MarkItemNameHandle.SetVisible(!1)
}
GetInteractiveFlag()
{

    return !1
}
}
exports.AreaMarkItemView = AreaMarkItemView;
//# sourceMappingURL=AreaMarkItemView.js.map
