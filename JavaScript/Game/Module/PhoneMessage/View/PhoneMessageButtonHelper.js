"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMessageButtonHelper = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PhoneMessageButtonHelper {
    constructor(i, t, e, h, s, n, o, a, r) {
        this.xTt = i, this.Lrc = t, this.rGi = e, this.$ug = h, this.Wug = s, this.Qug = n, this.wfg = o, this.wgg = a, this.Kug = r, this.SPe = void 0, this.W_g = 1, this.Q_g = 1, this.K_g = void 0, this.X_g = void 0, this.JTt = i => {
            if ("Phone_Circle_In" === i) {
                if (!this.Hhg()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            if ("Phone_Icon_Out" === i) {
                if (!this.Hhg()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            "Phone_Icon_In" === i && (this.Hhg() ? this.Qzf("Phone_Icon_Out") : this.Ecf())
        }, this.Wpu = (i, t) => {
            "Phone_Circle_Switch" === t && this.PopShowHeadIcon()
        }
    }
    Init() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.xTt), this.SPe.BindSequenceCloseEvent(this.JTt), this.Lrc.OnSequencePlayEvent.Bind(this.Wpu), this.W_g = this.rGi.GetAlpha(), this.K_g = this.rGi.GetRelativeTransform().GetScale3D(), this.Q_g = this.$ug.GetAlpha(), this.X_g = this.$ug.GetRelativeTransform().GetScale3D()
    }
    OnShowBattleChildView() {
        "Phone_Icon_Out" !== this.SPe?.GetCurrentSequence() && (0 === ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead ? this.Hhg() ? this.PopShowHeadIcon() : (this.SPe?.StopCurrentSequence(), this.Wug.SetUIActive(!1), this.$ug.SetUIActive(!0), this.Ecf()) : this.SPe?.ResumeSequence())
    }
    OnHideBattleChildView() {
        this.SPe?.PauseSequence()
    }
    Clear() {
        this.SPe?.Clear(), this.SPe = void 0
    }
    CheckAndPlayPhoneSequence() {
        void 0 === this.SPe?.GetCurrentSequence() && this.Hhg() && this.Qzf("Phone_Icon_Out")
    }
    PopShowHeadIcon() {
        var i, t;
        this.Hhg() && (t = (i = ModelManager_1.ModelManager.PhoneMsgModel).CurrentToBeNotifiedMsgInSmallHeadQueue.shift(), i.CurrentShowingMsgIdInSmallHead = t, this.Pgg(t))
    }
    Pgg(i) {
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i), i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(i.WhichChat).IconSmall;
        this.Wug.SetUIActive(!0), this.wfg.SetUIActive(!0), this.Kug(i, this.Qug), this.Qzf("Phone_Circle_In")
    }
    HideHeadIcon() {
        this.Qzf("Phone_Icon_In"), this.wfg.SetUIActive(!1), ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead = 0
    }
    Ecf() {
        this.$ug.SetUIActive(!0), this.Wug.SetUIActive(!1), this.wgg.SetUIActive(!1), this.rGi.SetAlpha(this.W_g), this.K_g && this.rGi.SetUIItemScale(this.K_g), this.$ug.SetAlpha(this.Q_g), this.X_g && this.$ug.SetUIItemScale(this.X_g)
    }
    Qzf(i) {
        this.SPe?.CheckSeqActorIsUnStopped(i) ? this.SPe?.ReplaySequenceByKey(i) : this.SPe?.PlaySequencePurely(i, !1, void 0, void 0, void 0)
    }
    Hhg() {
        return 0 < ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue.length
    }
}
exports.PhoneMessageButtonHelper = PhoneMessageButtonHelper;
//# sourceMappingURL=PhoneMessageButtonHelper.js.map