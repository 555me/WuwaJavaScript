"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CelebrationAwardSubView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTimePointRewardController_1 = require("../TimePointReward/ActivityTimePointRewardController"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
class CelebrationAwardSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityTimePointRewardData = void 0, this.LNe = void 0, this.b11 = void 0,
            this.R11 = void 0, this.wM1 = !1, this.qO1 = !1, this.L11 = () => {
                var i = this.ActivityTimePointRewardData.GetRewardDataList();
                1 === i[0].RewardState && ActivityTimePointRewardController_1.ActivityTimePointRewardController
                    .GetRewardById(this.ActivityTimePointRewardData.Id, i[0].Id)
            }, this.u6e = i => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(i.Data[0].ItemId)
            }, this.wNe = i => {
                this.ActivityBaseData.Id === i && (this.sqe(), this.Nda())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [3, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [4, UE.UIText],
            [5, UE.UIText],
            [0, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.SpineSkeletonAnimationComponent],
            [12, UE.SpineSkeletonAnimationComponent]
        ], this.BtnBindInfo = [
            [7, this.L11]
        ]
    }
    OnSetData() {
        this.ActivityTimePointRewardData = this.ActivityBaseData
    }
    async OnBeforeStartAsync() {
        var i = [],
            t = this.GetItem(0);
        this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, i.push(this.LNe.CreateThenShowByActorAsync(t
                .GetOwner())), this.b11 = new SmallItemGrid_1.SmallItemGrid, i.push(this.b11
                .CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())), this.b11.BindOnExtendToggleClicked(this.u6e), this.R11 = new SmallItemGrid_1
            .SmallItemGrid, i.push(this.R11.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())), this.R11.BindOnExtendToggleClicked(this.u6e), await Promise.all(i)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnStart() {
        var i = this.ActivityTimePointRewardData.LocalConfig,
            t = (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this
                .ActivityBaseData.GetTitle()), this.gxl(), !StringUtils_1.StringUtils.IsEmpty(i?.DescTheme));
        this.LNe.SetSubTitleVisible(t), t && this.LNe.SetSubTitleByTextId(i.DescTheme), this.GetSpine(11)
            .SetAnimation(0, "start", !1)
            .AnimationComplete.Add(() => {
                this.GetSpine(11)
                    .SetAnimation(0, "idle", !0)
            }), this.sqe(), this.Nda()
    }
    OnBeforeShow() {
        this.qO1 ? this.PlaySubViewSequence("ShowView") : (this.PlaySubViewSequence("Start1"), this.qO1 = !0)
    }
    sqe() {
        var i = this.ActivityTimePointRewardData.GetRewardDataList(),
            t = [];
        for (const r of ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(i[0]
                    .Id)
                .Rewards) {
            var e = [{
                    IncId: 0,
                    ItemId: r.Item1
                }, r.Item2],
                e = {
                    Data: e,
                    Type: 4,
                    ItemConfigId: e[0].ItemId,
                    BottomText: e[1].toString(),
                    IsLockVisible: 0 === i[0].RewardState,
                    IsReceivedVisible: 2 === i[0].RewardState
                };
            t.push(e)
        }
        this.b11.Apply(t[0]), this.b11.BindOnCanExecuteChange(() => !1), this.R11.Apply(t[1]), this.R11
            .BindOnCanExecuteChange(() => !1)
    }
    Nda() {
        var i = this.ActivityTimePointRewardData.GetRewardDataList(),
            t = 0 === i[0].RewardState;
        this.GetText(4)
            .SetUIActive(t), this.GetText(5)
            .SetUIActive(t), this.GetText(3)
            .SetUIActive(t), this.GetItem(6)
            .SetUIActive(!t), t ? (t = i[0].RewardTime - TimeUtil_1.TimeUtil.GetServerTimeStamp(), this.w11(t),
                t <= 1 && (i[0].HasUnlock = !0)) : (t = 1 === i[0].RewardState, this.GetText(8)
                .SetUIActive(!t), this.GetButton(7)
                .RootUIComp.SetUIActive(t), this.wM1 || (this.GetSpine(12)
                    .SetAnimation(0, "start", !1)
                    .AnimationComplete.Add(() => {
                        this.GetSpine(12)
                            .SetAnimation(0, "idle", !0)
                    }), this.wM1 = !0))
    }
    w11(i) {
        var t, e, i = i * TimeUtil_1.TimeUtil.Millisecond;
        i >= CommonDefine_1.SECOND_PER_DAY ? (e = i / TimeUtil_1.TimeUtil.Hour, t = Math.floor(e / TimeUtil_1
                    .TimeUtil.OneDayHourCount), e = Math.ceil(e - t * TimeUtil_1.TimeUtil.OneDayHourCount),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "CelebrationAwardLeftTimeDay",
                    `<color=#f39233>${t}</color>`, `<color=#f39233>${e}</color>`)) : i >= CommonDefine_1
            .SECOND_PER_HOUR ? (t = i / TimeUtil_1.TimeUtil.Minute, e = Math.floor(t / TimeUtil_1.TimeUtil
                    .Minute), t = Math.ceil(t - e * TimeUtil_1.TimeUtil.Minute), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(4), "CelebrationAwardLeftTimeHour", `<color=#f39233>${e}</color>`,
                    `<color=#f39233>${t}</color>`)) : i >= CommonDefine_1.SECOND_PER_MINUTE ? (e = i, t = Math
                .floor(i / TimeUtil_1.TimeUtil.Minute), e = Math.ceil(e - t * TimeUtil_1.TimeUtil.Minute),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "CelebrationAwardLeftTimeSecond",
                    `<color=#f39233>${t}</color>`, `<color=#f39233>${e}</color>`)) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), "CelebrationAwardLeftTimeLessSecond",
                `<color=#f39233>${Math.max(Math.floor(i),1)}</color>`)
    }
    gxl() {
        var [i, t] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this
            .ActivityTimePointRewardData);
        this.LNe.SetTimeTextVisible(i), i && this.LNe.SetTimeTextByText(t)
    }
    OnTimer(i) {
        this.Nda(), this.gxl()
    }
}
exports.CelebrationAwardSubView = CelebrationAwardSubView;
//# sourceMappingURL=CelebrationAwardSubView.js.map
