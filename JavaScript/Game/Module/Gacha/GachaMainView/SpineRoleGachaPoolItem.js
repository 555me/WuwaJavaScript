"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpineRoleGachaPoolItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityController_1 = require("../../Activity/ActivityController"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    ButtonFunctionComponent_1 = require("./ButtonFunctionComponent"),
    GachaPoolItem_1 = require("./GachaPoolItem"),
    RoleDescribeComponent_1 = require("./RoleDescribeComponent");
class SpineRoleGachaPoolItem extends GachaPoolItem_1.GachaPoolItem {
    constructor() {
        super(...arguments), this.mWt = void 0, this.Fpu = void 0, this.rZi = () => {
            var e;
            0 < this.GachaViewInfo.JumpId ? SkipTaskManager_1.SkipTaskManager.RunByConfigId(this
                    .GachaViewInfo.JumpId) : ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(this
                    .GachaViewInfo.TrialActivityId) ? (ActivityController_1.ActivityController
                    .CloseAndOpenActivityById("GachaMainView", this.GachaViewInfo.TrialActivityId, 4, this
                        .GachaViewInfo.TrialRoleId), (e = new LogReportDefine_1.OnClickGachaTryRoleLogEvent)
                    .i_gacha_id = this.GachaViewInfo.Id, e.i_role_id = this.GachaViewInfo.ShowIdList[0],
                    ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)) :
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("ErrorCode_1100253_Text")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.SpineSkeletonAnimationComponent]
        ]
    }
    async OnBeforeStartAsync() {
        await this.Npu(), await this.Vpu()
    }
    async Npu() {
        this.mWt = new RoleDescribeComponent_1.RoleDescribeComponent, await this.mWt.CreateThenShowByActorAsync(
            this.GetItem(0)
            .GetOwner())
    }
    async Vpu() {
        this.Fpu = new ButtonFunctionComponent_1.ButtonFunctionComponent, await this.Fpu
            .CreateThenShowByResourceIdAsync("UiItem_BtnFunction", this.mWt?.GetJumpBtnRoot()), this.Fpu
            .SetFunction(this.rZi)
    }
    Refresh() {
        var e;
        this.GachaViewInfo && (e = this.GachaViewInfo.ShowIdList[0], this.mWt.Update(e, 6 !== this.GachaType),
            StringUtils_1.StringUtils.IsBlank(this.GachaViewInfo.TextTexture) || this.SetTextureByPath(this
                .GachaViewInfo.TextTexture, this.GetTexture(1)), this.RefreshAnimation(), e = ModelManager_1
            .ModelManager.ActivityModel.IsActivityOpen(this.GachaViewInfo.TrialActivityId), this.Fpu
            ?.SetUiActive(0 < this.GachaViewInfo.JumpId || 0 < this.GachaViewInfo.TrialActivityId && e))
    }
    SetDescUiActive(e) {
        this.mWt.SetUiActive(e)
    }
    RefreshAnimation() {
        this.GetSpine(2)
            .SetAnimation(0, "idle", !0)
    }
}
exports.SpineRoleGachaPoolItem = SpineRoleGachaPoolItem;
//# sourceMappingURL=SpineRoleGachaPoolItem.js.map
