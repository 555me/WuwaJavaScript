"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonCelebrationAwardSubView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTimePointRewardController_1 = require("../TimePointReward/ActivityTimePointRewardController");
class MoonCelebrationAwardSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityTimePointRewardData = void 0, this.orm = 0, this.nrm = 0, this.L11 =
        () => {
            var e = this.ActivityTimePointRewardData.GetRewardDataList();
            1 === e[0].RewardState && ActivityTimePointRewardController_1.ActivityTimePointRewardController
                .GetRewardById(this.ActivityTimePointRewardData.Id, e[0].Id)
        }, this.srm = () => {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.orm)
        }, this.arm = () => {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.nrm)
        }, this.wNe = e => {
            this.ActivityBaseData.Id === e && (this.sqe(), this.Nda())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [4, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [10, UE.UIText],
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [5, UE.UIText],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.L11],
            [4, this.srm],
            [6, this.arm]
        ]
    }
    OnSetData() {
        this.ActivityTimePointRewardData = this.ActivityBaseData
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnStart() {
        this.GetText(10)
            .SetText(this.ActivityBaseData.GetTitle()), this.gxl(), this.sqe(), this.Nda()
    }
    sqe() {
        var e = this.ActivityTimePointRewardData.GetRewardDataList();
        let i = !1;
        for (const s of ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(e[0]
                    .Id)
                .Rewards) {
            var t = s.Item1,
                r = s.Item2,
                o = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(t);
            o && (i ? (this.SetTextureByPath(o.Icon, this.GetTexture(9)), this.GetText(7)
                .SetText("X" + r), this.nrm = t) : (this.SetTextureByPath(o.Icon, this.GetTexture(8)),
                this.GetText(5)
                .SetText("X" + r), i = !0, this.orm = t))
        }
    }
    Nda() {
        var e = this.ActivityTimePointRewardData.GetRewardDataList(),
            i = 0 === e[0].RewardState;
        this.GetText(2)
            .SetUIActive(i), i ? (i = e[0].RewardTime - TimeUtil_1.TimeUtil.GetServerTimeStamp(), this.w11(i),
                i <= 1 && (e[0].HasUnlock = !0), this.GetButton(0)
                .SetSelfInteractive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                    "Moon_Reward_Lock"), this.GetItem(11)
                .SetUIActive(!0)) : (i = 1 === e[0].RewardState, this.GetButton(0)
                .SetSelfInteractive(i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i ?
                    "Moon_Reward_Unlock" : "Moon_Reward_Finish"), this.GetItem(11)
                .SetUIActive(!1), i || (this.GetButton(4)
                    .SetSelfInteractive(!1), this.GetButton(6)
                    .SetSelfInteractive(!1)))
    }
    w11(e) {
        var i, t, e = e * TimeUtil_1.TimeUtil.Millisecond;
        e >= CommonDefine_1.SECOND_PER_DAY ? (t = e / TimeUtil_1.TimeUtil.Hour, i = Math.floor(t / TimeUtil_1
                    .TimeUtil.OneDayHourCount), t = Math.ceil(t - i * TimeUtil_1.TimeUtil.OneDayHourCount),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "CelebrationAwardLeftTimeDay",
                    `<color=#f39233>${i}</color>`, `<color=#f39233>${t}</color>`)) : e >= CommonDefine_1
            .SECOND_PER_HOUR ? (i = e / TimeUtil_1.TimeUtil.Minute, t = Math.floor(i / TimeUtil_1.TimeUtil
                    .Minute), i = Math.ceil(i - t * TimeUtil_1.TimeUtil.Minute), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(2), "CelebrationAwardLeftTimeHour", `<color=#f39233>${t}</color>`,
                    `<color=#f39233>${i}</color>`)) : e >= CommonDefine_1.SECOND_PER_MINUTE ? (t = e, i = Math
                .floor(e / TimeUtil_1.TimeUtil.Minute), t = Math.ceil(t - i * TimeUtil_1.TimeUtil.Minute),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "CelebrationAwardLeftTimeSecond",
                    `<color=#f39233>${i}</color>`, `<color=#f39233>${t}</color>`)) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), "CelebrationAwardLeftTimeLessSecond",
                `<color=#f39233>${Math.max(Math.floor(e),1)}</color>`)
    }
    gxl() {
        var [e, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(this
            .ActivityTimePointRewardData);
        this.GetText(3)
            .SetUIActive(e), e && this.GetText(3)
            .SetText(i)
    }
    OnTimer(e) {
        this.Nda(), this.gxl()
    }
}
exports.MoonCelebrationAwardSubView = MoonCelebrationAwardSubView;
//# sourceMappingURL=MoonCelebrationAwardSubView.js.map
