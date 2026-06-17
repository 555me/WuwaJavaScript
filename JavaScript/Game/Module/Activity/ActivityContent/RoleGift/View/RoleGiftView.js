"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleGiftView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    RoleDescribeComponent_1 = require("../../../../Gacha/GachaMainView/RoleDescribeComponent"),
    RoleController_1 = require("../../../../RoleUi/RoleController"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo"),
    ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    RoleGiftUtil_1 = require("../RoleGiftUtil");
class RoleGiftView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.RoleGiftData = void 0, this.t4f = void 0, this.mWt = void 0, this.BZa =
            void 0, this.nJp = void 0, this.JAp = () => {
                var i, t = this.RoleGiftData;
                t ? (i = t.GetRoleTrialId()) ? (RoleGiftUtil_1.RoleGiftUtil.Debug("OnBtnCheckDetailClick", [
                        "reason", "open_preview"
                    ], ["roleTrialId", i]), RoleController_1.RoleController.OpenRoleMainView(1, 0, [i])) :
                    RoleGiftUtil_1.RoleGiftUtil.Debug("OnBtnCheckDetailClick", ["reason", "no_role_trial_id"], [
                        "activityId", t.Id
                    ], ["roleId", t.GetRoleId()]) : RoleGiftUtil_1.RoleGiftUtil.Debug("OnBtnCheckDetailClick", [
                        "reason", "no_gift_data"
                    ], ["activityId", this.ActivityBaseData?.Id])
            }, this.Hmf = () => {
                var i = this.ActivityBaseData?.Id;
                void 0 !== i && (RoleGiftUtil_1.RoleGiftUtil.Debug("点击领奖", ["activityId", i]),
                    ActivityControllerHolder_1.ActivityControllerHolder.RoleGiftController
                    ?.RoleGiftRewardRequest(i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnSetData() {
        this.RoleGiftData = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var i = this.ActivityBaseData?.Id;
        if (void 0 !== i) {
            this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.t4f.SetData(this
                    .ActivityBaseData), this.t4f.SetClickFunc(this.Hmf), this.mWt = new RoleDescribeComponent_1
                .RoleDescribeComponent;
            var i = this.mWt.CreateByActorAsync(this.GetItem(1)
                    .GetOwner()),
                t = (this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.BZa
                    .CreateThenShowByActorAsync(this.GetItem(3)
                        .GetOwner())),
                e = (this.nJp = new ButtonItem_1.ButtonItem, this.nJp.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner()));
            await Promise.all([this.t4f.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), i, t, e]);
            const o = this.ActivityBaseData;
            this.BZa.ButtonCallBack = () => {
                ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(o.Id)
            }, this.mWt?.SetUiActive(!0), this.mWt?.SetLookBtnActive(!0), this.mWt && (this.mWt
                .OnClickLookCallback = () => {
                    this.JAp()
                }), this.t4f?.SetRewardComponentVisible(!1), this.nJp?.SetFunction(this.Hmf)
        }
    }
    OnStart() {
        this.RefreshView()
    }
    OnRefreshView() {
        this.t4f?.OnRefreshView(), this.bl()
    }
    bl() {
        var i, t = this.RoleGiftData;
        t && (i = t.IsUnLock(), this.GetItem(3)
            .SetUIActive(!i), i = i && !t.GetRewardHadGet(), this.nJp?.SetUiActive(i), this.nJp
            ?.SetEnableClick(i), this.nJp?.SetRedDotVisible(i), this.t4f?.GetFunctional()
            ?.SetUiActive(!1), this.t4f?.GetFunctional()
            ?.SetFunctionRedDotVisible(i), this.GetItem(4)
            .SetUIActive(t.GetRewardHadGet()), 0 < (i = t.GetRoleId())) && this.mWt?.Update(i)
    }
}
exports.RoleGiftView = RoleGiftView;
//# sourceMappingURL=RoleGiftView.js.map
