"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueFightInfoPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SurvivorsRogueController_1 = require("../../../SurvivorsRogue/SurvivorsRogueController"),
    SurvivorsRogueModel_1 = require("../../../SurvivorsRogue/SurvivorsRogueModel"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsRogueCollectionItem_1 = require("../ChildItem/SurvivorsRogueCollectionItem"),
    DEFAULT_COMBO_DURATION_TIME = 5e3;
class SurvivorsRogueFightInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.UUd = void 0, this.xUd = void 0, this.Ubd = void 0, this.Bbd = void 0, this
            .BUd = void 0, this.Obd = void 0, this.kUd = void 0, this.Gbd = void 0, this.Fbd = void 0, this
            .Nbd = void 0, this.CKd = void 0, this.jbd = void 0, this.NNd = 0, this.OUd = void 0, this.mNe = 0,
            this.ztm = 0, this.Jtm = 0, this._fe = !1, this.tHd = !1, this.ROm = 0, this.wOm = !1, this.Qbd =
        () => {
                SurvivorsRogueController_1.SurvivorsRogueController.OpenLeaveInstanceView()
            }, this.xNi = () => {
                UiManager_1.UiManager.OpenView("MenuView")
            }
    }
    get Wbd() {
        return 0 === this.NNd ? DEFAULT_COMBO_DURATION_TIME : this.NNd
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIArtText],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Qbd],
            [8, this.xNi]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.UUd = new SurvivorsRogueCollectionItem_1
            .SurvivorsRogueCollectionItem, await this.UUd.CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.Ubd = new SurvivorsRogueCollectionItem_1.SurvivorsRogueCollectionItem,
            await this.Ubd.CreateByActorAsync(this.GetItem(2)
                .GetOwner())
    }
    OnStart() {
        this.Bbd = this.GetItem(9), this.Obd = this.GetItem(10), this.Gbd = this.GetArtText(4), this.Fbd = this
            .GetSprite(3), this.Nbd = this.GetTexture(5), this.CKd = this.GetText(6), this.jbd = this.GetSprite(
                7), this.xUd = new LevelSequencePlayer_1.LevelSequencePlayer(this.UUd.GetRootItem()), this.xUd
            .BindSequenceCloseEvent(() => {
                this.xUd.PlayOrReplaySequenceByName("Close")
            }), this.BUd = new LevelSequencePlayer_1.LevelSequencePlayer(this.Bbd), this.BUd
            .BindSequenceCloseEvent(i => {
                "Close" === i && this.Bbd.SetUIActive(!1)
            }), this.kUd = new LevelSequencePlayer_1.LevelSequencePlayer(this.Obd), this.kUd
            .BindSequenceCloseEvent(i => {
                "Close" === i && this.Obd.SetUIActive(!1)
            }), this.OUd = [() => {
                this.BUd.StopPlayingSequence(), this.BUd.PlayOrReplaySequenceByName("KillNor")
            }, () => {
                this.BUd.StopPlayingSequence(), this.BUd.PlayOrReplaySequenceByName("KillMore")
            }, () => {
                this.BUd.StopPlayingSequence(), this.BUd.PlayOrReplaySequenceByName("KillMost")
            }, () => {
                this.BUd.StopPlayingSequence(), this.BUd.PlayOrReplaySequenceByName("KillMost")
            }], this.OUd.length !== SurvivorsRogueModel_1.COMBO_LEVEL_CONFIG_LENGTH && Log_1.Log.CheckError() &&
            Log_1.Log.Error("SurvivorsRogue", 79, "幸存者连杀等级配置数量不匹配", ["合法数量", SurvivorsRogueModel_1
                .COMBO_LEVEL_CONFIG_LENGTH
            ], ["实际数量", this.OUd.length]), this.Bbd.SetUIActive(!1), this.Obd.SetUIActive(!1), this.UUd
            .SetUiActive(!0), this.Ubd.SetUiActive(!1)
    }
    OnBeforeShow() {
        var i = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData;
        this.RefreshCurrencyNum(i.GetCurrencyCount(), !1), this.RefreshChestNum(i.GetChestCount(), !1), this
            .tHd = !0
    }
    OnBeforeHide() {
        this.tHd = !1
    }
    OnTick(i) {
        this.tHd && this._fe && (0 < this.ztm ? (this.ztm -= i, Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "SurvivorsRogue", 79, "连杀时间冻结中", ["剩余冻结时间", this.ztm])) : (this.mNe -= i, this.mNe <= 0 ? (
            this._fe = !1, this.Kbd(0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue",
            79, "连杀时间进度更新", ["RemainTime", this.mNe], ["ComboDurationTime", this.Wbd], [
                "Percent", this.mNe / this.Wbd
            ]), this.Kbd(this.mNe / this.Wbd))))
    }
    ResetFightInfo() {
        this.RefreshComboNum(0), this.RefreshPositiveArea(0)
    }
    RefreshComboNum(i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue", 79, "RefreshComboNum", ["ComboNum", i]), 0 ===
            i ? (this.ztm = 0, this.mNe = 0, this.Kbd(0), this.SetComboAreaActive(!1, 0 < this.ROm), this
                ._fe = !1, this.ROm = 0) : (this.Gbd.SetText(i.toString()), this.Kbd(1), this
                .SetComboAreaActive(!0, 0 === this.ROm), this._fe = !0, this.ROm = i), this.Ztm(i)
    }
    Ztm(e) {
        var t = ModelManager_1.ModelManager.SurvivorsRogueModel,
            i = t.CurComboConfig;
        if (i) {
            var s = i.ComboNum,
                o = i.ComboDuration;
            if (o.length !== s.length || s.length !== SurvivorsRogueModel_1.COMBO_LEVEL_CONFIG_LENGTH) Log_1.Log
                .CheckError() && Log_1.Log.Error("SurvivorsRogue", 79, "幸存者连杀等级配置数量不匹配", ["连杀阈值配置数量", s.length],
                    ["连杀时间配置数量", o.length], ["合法数量", SurvivorsRogueModel_1.COMBO_LEVEL_CONFIG_LENGTH]);
            else {
                var h = t.ComboTimerFreezeTimeCfg,
                    r = SurvivorsRogueModel_1.COMBO_LEVEL_CONFIG_LENGTH - 1;
                for (let i = 0; i < r; i++)
                    if (e >= s[i] && e < s[i + 1]) return void this.eim(i, o[i], t.ComboDurationAdditionCfg[i],
                        h[i]);
                this.eim(r, o[r], t.ComboDurationAdditionCfg[r], h[r])
            }
        }
    }
    eim(i, e, t, s) {
        this.OUd[i](), this.NNd = (e + t) * TimeUtil_1.TimeUtil.InverseMillisecond, this.Jtm !== i && (this
                .Jtm = i, this.ztm += s * TimeUtil_1.TimeUtil.InverseMillisecond), this.mNe = this.NNd, Log_1
            .Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue", 79, "幸存者连杀时间刷新", ["基础时间", e], ["额外时间", t], [
                "冻结时间", s
            ], ["剩余时间", this.mNe], ["最大时间", this.Wbd], ["连杀进度条百分比", this.mNe / this.Wbd])
    }
    RefreshCurrencyNum(i, e = !0) {
        var t = 0 < ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetGoldGainEfficiency();
        this.UUd.Refresh(i, t, e)
    }
    RefreshChestNum(i, e = !0) {
        this.Ubd.Refresh(i, !1, e)
    }
    SetChestActive(i) {
        this.Ubd.SetUiActive(i), this.BUd.StopPlayingSequence(), this.BUd.PlayOrReplaySequenceByName("Start")
    }
    SetComboAreaActive(i, e = !0) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue", 79, "SetComboAreaActive", ["Active", i], [
            "PlaySequence", e
        ]), this.BUd.StopPlayingSequence(), i ? (this.Bbd.SetUIActive(!0), e && this.BUd
            .PlayOrReplaySequenceByName("Start")) : e ? (this.BUd.StopPlayingSequence(), this.BUd
            .PlayOrReplaySequenceByName("Close")) : this.Bbd.SetUIActive(!1)
    }
    SetPositiveAreaActive(i, e = !0) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue", 79, "SetPositiveAreaActive", ["Active", i], [
                "PlaySequence", e
            ]), this.kUd.StopPlayingSequence(), i ? (this.Obd.SetUIActive(!0), this.Nbd.SetUIActive(!0), this
                .jbd.SetUIActive(!0), this.kUd.PlayOrReplaySequenceByName("Start")) : e ? this.kUd
            .PlayOrReplaySequenceByName("Close") : this.Obd.SetUIActive(!1), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.SurvivorsRogueComboBuffShow, i)
    }
    RefreshPositiveArea(i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("SurvivorsRogue", 79, "RefreshPositiveArea", ["Value", i]);
        var e = 0 < i;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.CKd, "SurvivorsCombat_IncomeBuff", Math.ceil(i / 100)), this
            .SetPositiveAreaActive(e, this.wOm !== e), this.wOm = e
    }
    Kbd(i) {
        this.Fbd.bIsUIActive && this.Fbd.SetFillAmount(i)
    }
}
exports.SurvivorsRogueFightInfoPanel = SurvivorsRogueFightInfoPanel;
//# sourceMappingURL=SurvivorsRogueFightInfoPanel.js.map
