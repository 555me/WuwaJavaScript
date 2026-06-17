"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AwardPanel = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityTimePointRewardController_1 = require("../../TimePointReward/ActivityTimePointRewardController"),
    AnniversaryCelebrationDefine_1 = require("../AnniversaryCelebrationDefine"),
    AwardItem_1 = require("./AwardItem"),
    REWARD_COUNT = 3;
class AwardPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.LOe = void 0, this.TWC = [], this.FVc = () => {
            1 === this.Pe.RewardState && ActivityTimePointRewardController_1
                .ActivityTimePointRewardController.GetRewardById(this.LOe, this.Pe.Id)
        }, this.RWC = () => {
            this.jbe(0)
        }, this.LWC = () => {
            this.jbe(1)
        }, this.bWC = () => {
            this.jbe(2)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.RWC],
            [2, this.LWC],
            [3, this.bWC],
            [9, this.FVc]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        let t = 1;
        for (let e = 0; e < REWARD_COUNT; e++) {
            var r = new AwardItem_1.AwardItem;
            this.TWC.push(r), i.push(r.CreateThenShowByActorAsync(this.GetButton(t++)
                .GetOwner()))
        }
        await Promise.all(i)
    }
    SetActivityId(e) {
        this.LOe = e
    }
    Refresh(e) {
        this.Pe = e;
        var i = ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(this.Pe.Id);
        if (i)
            for (let e = 0; e < REWARD_COUNT; e++) {
                var t = i.Rewards[e];
                this.TWC[e].Refresh(this.Pe, t)
            }
    }
    RefreshState(i, e) {
        var t = 0 === i.RewardState,
            r = 1 === i.RewardState,
            n = 2 === i.RewardState,
            r = (this.GetItem(10)
                .SetUIActive(t), this.GetItem(11)
                .SetUIActive(r), this.GetItem(12)
                .SetUIActive(n), this.GetItem(13)
                .SetUIActive(n), this.GetItem(14)
                .SetUIActive(n), this.GetItem(8)
                .SetUIActive(r), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e), this.GetItem(6)
                .SetUIActive(t), this.GetItem(4)
                .SetUIActive(t), t && (n = i.RewardTime - TimeUtil_1.TimeUtil.GetServerTimeStamp(), this.w11(n),
                    n <= 1) && (i.HasUnlock = !0), ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig
                .GetTimePointRewardById(i.Id));
        if (r) {
            for (let e = 0; e < REWARD_COUNT; e++) this.TWC[e].RefreshState(i);
            this.GetItem(0)
                .SetUIActive(1 === i.RewardState), this.LXC(i)
        }
    }
    LXC(i) {
        for (let e = 0; e < REWARD_COUNT; e++) this.TWC[e].RefreshState(i)
    }
    w11(e) {
        var i, t, e = e * TimeUtil_1.TimeUtil.Millisecond;
        e >= CommonDefine_1.SECOND_PER_DAY ? (t = e / TimeUtil_1.TimeUtil.Hour, i = Math.floor(t / TimeUtil_1
                    .TimeUtil.OneDayHourCount), t = Math.floor(t - i * TimeUtil_1.TimeUtil.OneDayHourCount),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "AnniversaryWelfare_LeftTime_Day",
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${i}</color>`,
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${t}</color>`)) : e >=
            CommonDefine_1.SECOND_PER_HOUR ? (i = e / TimeUtil_1.TimeUtil.Minute, t = Math.floor(i / TimeUtil_1
                    .TimeUtil.Minute), i = Math.floor(i - t * TimeUtil_1.TimeUtil.Minute), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(5), "AnniversaryWelfare_LeftTime_Hour",
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${t}</color>`,
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${i}</color>`)) : e >=
            CommonDefine_1.SECOND_PER_MINUTE ? (t = e, i = Math.floor(e / TimeUtil_1.TimeUtil.Minute), t = Math
                .floor(t - i * TimeUtil_1.TimeUtil.Minute), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                    "AnniversaryWelfare_LeftTime_Second",
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${i}</color>`,
                    `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${t}</color>`)) : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(5), "AnniversaryWelfare_LeftTime_LessSecond",
                `<color=${AnniversaryCelebrationDefine_1.TINE_LEFT_COLOR}>${Math.max(Math.floor(e),1)}</color>`)
    }
    jbe(e) {
        var i;
        this.Pe && (i = ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(this
            .Pe.Id)) && (i = i.Rewards[e]) && (e = i.Item1, ControllerHolder_1.ControllerHolder
            .ItemController.OpenItemTipsByItemId(e))
    }
}
exports.AwardPanel = AwardPanel;
//# sourceMappingURL=AwardPanel.js.map
