"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityEnterItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class AnniversaryActivityEnterItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.NTt = () => {}, this.SequencePlayer = void 0, this.eTt =
        () => {
            this.Data && this.NTt(this.Data?.GetSubId())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetClickCallback(e) {
        this.NTt = e
    }
    Refresh(e) {
        var t, i, s;
        e ? (i = (this.Data = e)
            .GetCurrentState(), s = e.NeedPlayUnlockSequence(), t = 0 === i || 3 === i || s, Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Activity", 95, "[周年庆入口] Refresh 入口状态", ["subId", e
            .GetSubId()], ["activityId", e.GetActivityId()], ["state", i], ["hasActivityData", !!e
                    .GetActivityData()
                ], ["needPlayUnlockSequence", s], ["isLock", t]), (i = ConfigManager_1.ConfigManager
                .AnniversaryActivityConfig.GetAnniversaryEntranceById(e.GetSubId())) && this
            .SetTextureByPath(i.IconPath, this.GetTexture(3)), (s = ConfigManager_1.ConfigManager
                .ActivityConfig.GetActivityConfig(e.GetActivityId())) && this.GetText(12)
            ?.ShowTextNew(s.Title), this.GetItem(6)
            ?.SetUIActive(!1), this.Euo(t), this.GetItem(4)
            ?.SetUIActive(!1), this.GetTexture(5)
            ?.SetUIActive(!1), this.RefreshRedDotItem(), this.RefreshFinished(), this
        .ChildUpdateStateInfo(), this.OnTipsTimerTick()) : this.Euo(!0)
    }
    OnTipsTimerTick() {
        0 === this.Data?.GetCurrentState() ? this.RefreshTimeText() : this.ChildUpdateTips()
    }
    RefreshTimeText() {
        var e, t;
        this.Data && (t = this.Data.GetUnlockTime, e = TimeUtil_1.TimeUtil.GetServerTime(), this.GetText(1)
                ?.SetUIActive(0 < t && e < t), 0 < t) && e < t && (e = ConfigManager_1.ConfigManager.TextConfig
                .GetMultiTextByKey("Activity_Anniversary2 _Countdown"), t = ModelManager_1.ModelManager
                .ActivityModel?.GetRemainTimeText(t, e)) && this.GetText(1)
            ?.SetText(t)
    }
    async PlayUnlockSequence() {
        this.Euo(!0), await this.SequencePlayer?.PlaySequenceAsync("Unlock", new CustomPromise_1.CustomPromise),
            this.Euo(!1), this.Data && ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki
                .Protocol.Wjg.Proto_AnniversaryActivityFirstClick)
            ?.Add(this.Data.GetActivityId())
    }
    Euo(e) {
        this.GetItem(2)
            ?.SetUIActive(e), this.GetItem(10)
            ?.SetUIActive(e), this.GetItem(11)
            ?.SetUIActive(!e), this.GetTexture(3)
            ?.SetIsGray(e)
    }
    RefreshRedDotItem() {
        var e = this.Data?.GetActivityData()
            ?.RedPointShowState ?? !1;
        this.GetItem(13)
            ?.SetUIActive(e)
    }
    RefreshFinished() {
        var e = this.Data?.GetActivityData()
            ?.FinishShowState ?? !1;
        this.GetTexture(14)
            ?.SetUIActive(e)
    }
    ChildUpdateStateInfo() {}
    ChildUpdateTips() {}
}
exports.AnniversaryActivityEnterItem = AnniversaryActivityEnterItem;
//# sourceMappingURL=AnniversaryActivityEnterItem.js.map
