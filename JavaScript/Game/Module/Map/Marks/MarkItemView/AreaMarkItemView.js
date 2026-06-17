"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaMarkItemView = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    AreaByDeliveryMarkId_1 = require("../../../../../Core/Define/ConfigQuery/AreaByDeliveryMarkId"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ConfigMarkItemView_1 = require("./ConfigMarkItemView"),
    LEVEL_TWO_SIZE = 48,
    LEVEL_TREE_SIZE = 36;
class AreaMarkItemView extends ConfigMarkItemView_1.ConfigMarkItemView {
    constructor(e) {
        super(e)
    }
    OnViewRefresh() {
        this.SetNameText()
    }
    SetNameText() {
        var a = AreaByDeliveryMarkId_1.configAreaByDeliveryMarkId.GetConfig(this.Holder.MarkId);
        if (a) {
            var t = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(a.AreaId),
                o = this.Holder.MarkConfig.MarkTitle;
            let e = LEVEL_TREE_SIZE,
                r = "",
                i = "SmallAreaName";
            var n = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                    "MapAreaMarkDisableExploreDungeonList") ?? [],
                n = (2 !== a.Level || a.IsDisableInExplore || n.includes(ModelManager_1.ModelManager
                        .CreatureModel.GetInstanceId()) || !ModelManager_1.ModelManager.WorldMapModel
                    .AreaMarkProgressVisible || (a = t?.GetProgress()
                        ?.toString() ?? "0", r = t?.IsReachMaxProgress ? StringUtils_1.StringUtils.Format(
                            "<color=#ffd12f>{0}%</color>", a) : StringUtils_1.StringUtils.Format("{0}%", a), e =
                        LEVEL_TWO_SIZE, i = "BigAreaName"), MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        i)),
                t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(o);
            this.MarkItemNameHandle.SetName({
                Txt: StringUtils_1.StringUtils.Format(n, t, r),
                FontSize: e
            }), this.MarkItemNameHandle.SetVisible(!0)
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 63, "缺少区域配置", ["标记id", this.Holder.MarkId
            .toString()
        ]), this.MarkItemNameHandle.SetVisible(!1)
    }
    GetInteractiveFlag() {
        return !1
    }
}
exports.AreaMarkItemView = AreaMarkItemView;
//# sourceMappingURL=AreaMarkItemView.js.map
