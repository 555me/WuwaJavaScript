"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayLogic = void 0;
const TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem"),
    UiAudioModel_1 = require("../../../../../../Ui/UiAudioModel"),
    DropCatchGameplayAttribute_1 = require("./DropCatchGameplayAttribute"),
    DropCatchGameplayCollisionMgr_1 = require("./DropCatchGameplayCollisionMgr"),
    DropCatchGameplayCommandMgr_1 = require("./DropCatchGameplayCommandMgr"),
    DropCatchGameplayDropItemMgr_1 = require("./DropCatchGameplayDropItemMgr"),
    DropCatchGameplayInputMgr_1 = require("./DropCatchGameplayInputMgr"),
    DropCatchGameplayModifierMgr_1 = require("./DropCatchGameplayModifierMgr"),
    DropCatchGameplayRoleMgr_1 = require("./DropCatchGameplayRoleMgr"),
    DropCatchGameplayTimeMgr_1 = require("./DropCatchGameplayTimeMgr");
class DropCatchGameplayLogic {
    constructor() {
        this.sKe = TickSystem_1.TickSystem.InvalidId, this.Proxy = void 0, this.VWg = void 0, this.HWg = void 0, this.jWg = void 0, this.$Wg = void 0, this.WWg = void 0, this.KWg = void 0, this.QWg = void 0, this.XWg = void 0, this.YWg = void 0, this.JWg = 3, this.QXg = 3, this.zWg = void 0, this.GetProxy = () => this.Proxy, this.GetGameplayTimeMgr = () => this.VWg, this.GetGameplayRoleMgr = () => this.HWg, this.GetGameplayDropItemMgr = () => this.jWg, this.GetGameplayCollisionMgr = () => this.$Wg, this.GetGameplayCommandMgr = () => this.WWg, this.GetGameplayModifierMgr = () => this.KWg, this.GetGameplayInputMgr = () => this.zWg, this.GetGameplayArea = () => this.QWg, this.Pause = () => {
            2 !== this.JWg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe), this.QXg = this.JWg, this.JWg = 2)
        }, this.Resume = () => {
            2 === this.JWg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe), this.JWg = this.QXg)
        }, this.J_ = t => {
            0 === this.JWg ? this.pCC(t) : 1 === this.JWg && this.vCC(t)
        }
    }
    Init(t) {
        this.Proxy = t, this.End();
        t = this.Proxy.GetGameplayConfig();
        this.QWg = {
            MinX: t?.Area[0] ?? 0,
            MinY: t?.Area[1] ?? 0,
            MaxX: t?.Area[2] ?? 0,
            MaxY: t?.Area[3] ?? 0
        }, this.ZWg(), this.eKg()
    }
    ZWg() {
        this.KWg || (this.KWg = new DropCatchGameplayModifierMgr_1.DropCatchGameplayModifierMgr(this)), this.KWg.Init?.(), this.WWg || (this.WWg = new DropCatchGameplayCommandMgr_1.DropCatchGameplayCommandMgr(this)), this.WWg.Init?.(), this.VWg || (this.VWg = new DropCatchGameplayTimeMgr_1.DropCatchGameplayTimeMgr(this)), this.VWg.Init?.(), this.zWg || (this.zWg = new DropCatchGameplayInputMgr_1.DropCatchGameplayInputMgr(this)), this.zWg.Init?.(), this.HWg || (this.HWg = new DropCatchGameplayRoleMgr_1.DropCatchGameplayRoleMgr(this)), this.HWg.Init?.(), this.jWg || (this.jWg = new DropCatchGameplayDropItemMgr_1.DropCatchGameplayDropItemMgr(this)), this.jWg.Init?.(), this.$Wg || (this.$Wg = new DropCatchGameplayCollisionMgr_1.DropCatchGameplayCollisionMgr(this)), this.$Wg.Init?.()
    }
    eKg() {
        this.XWg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("AddScoreRate", 1), this.YWg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("EnergyGetRate", 1)
    }
    Ready() {
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "DropCatchGameplayLogic", 0, !0, void 0, !0).Id, this.JWg = 0
    }
    Play() {
        this.JWg = 1;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventShow(t.GetViewId(), t.GetRootActor(), "play_ui_music_coincatch")
    }
    End() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId), this.JWg = 3;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventDestroy(t.GetViewId(), t.GetRootActor(), "play_ui_music_coincatch")
    }
    pCC(t) {
        this.zWg?.OnReadyTick?.(t), this.HWg?.OnReadyTick?.(t)
    }
    vCC(t) {
        this.VWg?.OnTick?.(t), this.KWg?.OnTick?.(t), this.jWg?.OnTick?.(t), this.zWg?.OnTick?.(t), this.HWg?.OnTick?.(t), this.WWg?.OnTick?.(t), this.$Wg?.OnTick?.(t)
    }
    UseRoleSkill() {
        "Enable" === this.HWg?.GetRole()?.GetSkillState() && (this.HWg?.GetRole()?.UseSkill(), this.WWg?.ExecuteSkillCommand())
    }
    GetEnergyGetRate() {
        return this.YWg.GetFinalValue()
    }
    GetAddScoreRate() {
        return this.XWg.GetFinalValue()
    }
    GetRole() {
        return this.HWg?.GetRole()
    }
    GetRemainingTime() {
        return this.VWg?.GetRemainingTime() ?? 0
    }
    GetAddScoreRateAttr() {
        return this.XWg
    }
    GetEnergyGetRateAttr() {
        return this.YWg
    }
    GetGameplayState() {
        return this.JWg
    }
    Destroy() {
        this.End(), this.VWg?.Destroy?.(), this.HWg?.Destroy?.(), this.jWg?.Destroy?.(), this.$Wg?.Destroy?.(), this.WWg?.Destroy?.(), this.zWg?.Destroy?.(), this.KWg?.Destroy?.()
    }
}
exports.DropCatchGameplayLogic = DropCatchGameplayLogic;
//# sourceMappingURL=DropCatchGameplayLogic.js.map