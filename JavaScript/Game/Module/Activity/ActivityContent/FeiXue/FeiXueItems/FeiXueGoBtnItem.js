"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeiXueGoBtnItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    FeiXueDefine_1 = require("../FeiXueDefine");
class FeiXueGoBtnItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tWg = void 0, this.CNe = void 0, this.Pe = void 0, this.GOe = void 0, this
            .RefreshRemainTimeText = e => {
                var i, t = Math.max(0, this.Pe.UnlockTime / TimeUtil_1.TimeUtil.InverseMillisecond - TimeUtil_1
                    .TimeUtil.GetServerTime());
                t <= 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43,
                        `剩余时间显示失败，绯雪任务解锁时间戳小于当前时间戳，Id${this.Pe.Config.Id}，时间戳` + this.Pe.UnlockTime), this
                    .wgC()) : (i = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(FeiXueDefine_1
                        .FEIXUE_TIME_LEFT_TEXT_ID), t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t)
                    .CountDownText, this.GetText(1)
                    .SetText(i + t))
            }, this.iWg = () => {
                this.Pe && -1 !== this.CNe.GetFirstDoingTaskIndex() && (this.CNe.CancelFirstDoingTaskRedDot(),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshActivityTab, this.CNe
                    .Id), SkipTaskManager_1.SkipTaskManager.Run(7, this.Pe.Config.QuestId))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.iWg]
        ]
    }
    OnStart() {
        this.tWg = this.GetButton(0)
            .GetOwner()
            .GetComponentByClass(UE.UIInteractionGroup.StaticClass())
    }
    OnBeforeDestroy() {
        this.wgC()
    }
    RefreshBtnView(e, i) {
        this.Pe = e, this.CNe = i;
        i = e.IsLock;
        this.GetSprite(4)
            .SetUIActive(i), this.GetSprite(3)
            .SetUIActive(!i), this.tWg.SetInteractable(!i), i ? (this.RefreshRemainTimeText(0), this.PgC()) : (
                this.wgC(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.QuestName)), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(2), "FeiXueWarmup_1001", this.CNe
                .GetClaimableOrFinishedTaskNum(), this.CNe.GetTotalTaskNum()), this.GetItem(5)
            .SetUIActive(this.CNe.IsFirstDoingTaskIsUnClick())
    }
    PgC() {
        void 0 === this.GOe && (this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this.RefreshRemainTimeText,
            TimeUtil_1.TimeUtil.InverseMillisecond, void 0, void 0))
    }
    wgC() {
        void 0 !== this.GOe && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe), this.GOe = void 0)
    }
}
exports.FeiXueGoBtnItem = FeiXueGoBtnItem;
//# sourceMappingURL=FeiXueGoBtnItem.js.map
