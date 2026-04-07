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
        this.sKe = TickSystem_1.TickSystem.InvalidId, this.Proxy = void 0, this.bKg = void 0, this.LKg = void 0, this.wKg = void 0, this.PKg = void 0, this.AKg = void 0, this.DKg = void 0, this.UKg = void 0, this.xKg = void 0, this.BKg = void 0, this.kKg = 3, this.UYg = 3, this.qKg = void 0, this.GetProxy = () => this.Proxy, this.GetGameplayTimeMgr = () => this.bKg, this.GetGameplayRoleMgr = () => this.LKg, this.GetGameplayDropItemMgr = () => this.wKg, this.GetGameplayCollisionMgr = () => this.PKg, this.GetGameplayCommandMgr = () => this.AKg, this.GetGameplayModifierMgr = () => this.DKg, this.GetGameplayInputMgr = () => this.qKg, this.GetGameplayArea = () => this.UKg, this.Pause = () => {
            2 !== this.kKg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe), this.UYg = this.kKg, this.kKg = 2)
        }, this.Resume = () => {
            2 === this.kKg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe), this.kKg = this.UYg)
        }, this.J_ = t => {
            0 === this.kKg ? this.YvC(t) : 1 === this.kKg && this.zvC(t)
        }
    }
    Init(t) {
        this.Proxy = t, this.End();
        t = this.Proxy.GetGameplayConfig();
        this.UKg = {
            MinX: t?.Area[0] ?? 0,
            MinY: t?.Area[1] ?? 0,
            MaxX: t?.Area[2] ?? 0,
            MaxY: t?.Area[3] ?? 0
        }, this.OKg(), this.GKg()
    }
    OKg() {
        this.DKg || (this.DKg = new DropCatchGameplayModifierMgr_1.DropCatchGameplayModifierMgr(this)), this.DKg.Init?.(), this.AKg || (this.AKg = new DropCatchGameplayCommandMgr_1.DropCatchGameplayCommandMgr(this)), this.AKg.Init?.(), this.bKg || (this.bKg = new DropCatchGameplayTimeMgr_1.DropCatchGameplayTimeMgr(this)), this.bKg.Init?.(), this.qKg || (this.qKg = new DropCatchGameplayInputMgr_1.DropCatchGameplayInputMgr(this)), this.qKg.Init?.(), this.LKg || (this.LKg = new DropCatchGameplayRoleMgr_1.DropCatchGameplayRoleMgr(this)), this.LKg.Init?.(), this.wKg || (this.wKg = new DropCatchGameplayDropItemMgr_1.DropCatchGameplayDropItemMgr(this)), this.wKg.Init?.(), this.PKg || (this.PKg = new DropCatchGameplayCollisionMgr_1.DropCatchGameplayCollisionMgr(this)), this.PKg.Init?.()
    }
    GKg() {
        this.xKg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("AddScoreRate", 1), this.BKg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("EnergyGetRate", 1)
    }
    Ready() {
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "DropCatchGameplayLogic", 0, !0, void 0, !0).Id, this.kKg = 0
    }
    Play() {
        this.kKg = 1;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventShow(t.GetViewId(), t.GetRootActor(), "play_ui_music_coincatch")
    }
    End() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId), this.kKg = 3;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventDestroy(t.GetViewId(), t.GetRootActor(), "play_ui_music_coincatch")
    }
    YvC(t) {
        this.qKg?.OnReadyTick?.(t), this.LKg?.OnReadyTick?.(t)
    }
    zvC(t) {
        this.bKg?.OnTick?.(t), this.DKg?.OnTick?.(t), this.wKg?.OnTick?.(t), this.qKg?.OnTick?.(t), this.LKg?.OnTick?.(t), this.AKg?.OnTick?.(t), this.PKg?.OnTick?.(t)
    }
    UseRoleSkill() {
        "Enable" === this.LKg?.GetRole()?.GetSkillState() && (this.LKg?.GetRole()?.UseSkill(), this.AKg?.ExecuteSkillCommand())
    }
    GetEnergyGetRate() {
        return this.BKg.GetFinalValue()
    }
    GetAddScoreRate() {
        return this.xKg.GetFinalValue()
    }
    GetRole() {
        return this.LKg?.GetRole()
    }
    GetRemainingTime() {
        return this.bKg?.GetRemainingTime() ?? 0
    }
    GetAddScoreRateAttr() {
        return this.xKg
    }
    GetEnergyGetRateAttr() {
        return this.BKg
    }
    GetGameplayState() {
        return this.kKg
    }
    Destroy() {
        this.End(), this.bKg?.Destroy?.(), this.LKg?.Destroy?.(), this.wKg?.Destroy?.(), this.PKg?.Destroy?.(), this.AKg?.Destroy?.(), this.qKg?.Destroy?.(), this.DKg?.Destroy?.()
    }
}
exports.DropCatchGameplayLogic = DropCatchGameplayLogic;
//# sourceMappingURL=DropCatchGameplayLogic.js.map