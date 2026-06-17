"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBuffActiveTips = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
class FlagChallengeBuffActiveTips extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.TipCountDown = 0, this.ShowBuffList = [], this
            .CurShowInfo = void 0, this.Pe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ]
    }
    OnStart() {
        var t = this.OpenParam.ActivityId,
            t = (this.Pe = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(t), this
                .ShowBuffList = this.Pe.GetBuffActiveTipsList(), this.GetItem(3)
                ?.SetUIActive(!0), this.GetItem(5)
                ?.SetUIActive(!0), this.GetItem(4)
                ?.SetUIActive(!1), this.ShowBuffList.shift());
        t ? this.UpdateData(t) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "Buff激活显示结束"),
            this.CloseMe())
    }
    OnBeforeDestroy() {
        this.Pe?.ClearBuffActiveTipsList()
    }
    UpdateData(t) {
        this.CurShowInfo = t, this.CurShowInfo ? (this.TipCountDown = ConfigManager_1.ConfigManager
            .FlagChallengeConfig.GetBuffShowTime(), (t = this.Pe.GetBuffData(this.CurShowInfo.BuffId)) ? (
                this.GetText(1)
                .ShowTextNew(t.Config.BuffName), this.GetText(2)
                .ShowTextNew(t.Config.BuffDesc), this.UpdateState()) : Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("FlagChallenge", 97, "找不到Buff数据", ["buffId", this.CurShowInfo.BuffId])) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "Buff激活显示结束"), this.CloseMe())
    }
    UpdateState() {
        switch (this.CurShowInfo.State) {
            case 1:
                this.SetStateActive();
                break;
            case 2:
                this.SetStateTempActive();
                break;
            case 0:
                this.SetStateNotActive()
        }
    }
    SetStateActive() {
        this.rWi(!1), this._iu("Morale_title_24"), this.uiu("SP_ItemNewBg"), this.ciu(9), this.diu(!1), this
            .miu(!1)
    }
    SetStateTempActive() {
        this.rWi(!0), this._iu("Morale_title_25"), this.uiu("SP_ItemNewBg"), this.ciu(9), this.diu(!1), this
            .miu(!1)
    }
    SetStateNotActive() {
        this.rWi(!1), this._iu("Morale_title_26"), this.uiu("SP_InvalidationBg"), this.ciu(10), this.diu(!0),
            this.miu(!0)
    }
    rWi(t) {
        this.GetItem(7)
            .SetUIActive(t)
    }
    _iu(t) {
        this.GetText(8)
            ?.ShowTextNew(t)
    }
    uiu(t) {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            i = this.GetSprite(6);
        this.SetSpriteByPath(t, i, !1)
    }
    ciu(t) {
        for (const i of [9, 10]) this.GetItem(i)
            .SetUIActive(i === t)
    }
    diu(t) {
        this.GetItem(11)
            .SetUIActive(t)
    }
    miu(t) {
        var i = this.GetText(1);
        i?.SetChangeColor(t, i.changeColor)
    }
    OnTick(t) {
        this.TipCountDown <= 0 || (this.TipCountDown -= t, this.TipCountDown <= 0 && this.fiu())
    }
    fiu() {
        0 < this.ShowBuffList.length ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
            "刷新下个Buff数据"), this.s9_()) : this.CloseMe()
    }
    async s9_() {
        await this.PlaySequenceAsync("Close");
        var t = this.ShowBuffList.shift();
        t ? (this.PlaySequence("Start"), this.UpdateData(t)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "FlagChallenge", 97, "Buff激活显示结束"), this.CloseMe())
    }
}
exports.FlagChallengeBuffActiveTips = FlagChallengeBuffActiveTips;
//# sourceMappingURL=FlagChallengeBuffActiveTips.js.map
