"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DropCatchGameplayLogic = void 0;
const TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem");
UiAudioModel_1 = require("../../../../../../Ui/UiAudioModel");
DropCatchGameplayAttribute_1 = require("./DropCatchGameplayAttribute");
DropCatchGameplayCollisionMgr_1 = require("./DropCatchGameplayCollisionMgr");
DropCatchGameplayCommandMgr_1 = require("./DropCatchGameplayCommandMgr");
DropCatchGameplayDropItemMgr_1 = require("./DropCatchGameplayDropItemMgr");
DropCatchGameplayInputMgr_1 = require("./DropCatchGameplayInputMgr");
DropCatchGameplayModifierMgr_1 = require("./DropCatchGameplayModifierMgr");
DropCatchGameplayRoleMgr_1 = require("./DropCatchGameplayRoleMgr");
DropCatchGameplayTimeMgr_1 = require("./DropCatchGameplayTimeMgr");
class DropCatchGameplayLogic
{

    constructor()
    {

        this.sKe = TickSystem_1.TickSystem.InvalidId;
        this.Proxy = void 0;
        this.wKg = void 0;
        this.PKg = void 0;
        this.AKg = void 0;
        this.DKg = void 0;
        this.UKg = void 0;
        this.xKg = void 0;
        this.BKg = void 0;
        this.kKg = void 0;
        this.qKg = void 0;
        this.OKg = 3;
        this.UYg = 3;
        this.GKg = void 0;
        this.GetProxy = () => this.Proxy;
        this.GetGameplayTimeMgr = () => this.wKg;
        this.GetGameplayRoleMgr = () => this.PKg;
        this.GetGameplayDropItemMgr = () => this.AKg;
        this.GetGameplayCollisionMgr = () => this.DKg;
        this.GetGameplayCommandMgr = () => this.UKg;
        this.GetGameplayModifierMgr = () => this.xKg;
        this.GetGameplayInputMgr = () => this.GKg;
        this.GetGameplayArea = () => this.BKg;
        this.Pause = () =>
        {

            2 !== this.OKg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe); this.UYg = this.OKg; this.OKg = 2)
        };
        this.Resume = () =>
        {

            2 === this.OKg && (this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe); this.OKg = this.UYg)
        };
        this.J_ = t =>
        {

            0 === this.OKg ? this.qEC(t) : 1 === this.OKg && this.OEC(t)
        }
    }
    Init(t)
    {

        this.Proxy = t;
        this.End();
        t = this.Proxy.GetGameplayConfig();
        this.BKg = {

            MinX: t?.Area[0] ?? 0,
            MinY: t?.Area[1] ?? 0,
            MaxX: t?.Area[2] ?? 0,
            MaxY: t?.Area[3] ?? 0
        };
        this.FKg();
        this.NKg()
    }
    FKg()
    {

        this.xKg || (this.xKg = new DropCatchGameplayModifierMgr_1.DropCatchGameplayModifierMgr(this));
        this.xKg.Init?.();
        this.UKg || (this.UKg = new DropCatchGameplayCommandMgr_1.DropCatchGameplayCommandMgr(this));
        this.UKg.Init?.();
        this.wKg || (this.wKg = new DropCatchGameplayTimeMgr_1.DropCatchGameplayTimeMgr(this));
        this.wKg.Init?.();
        this.GKg || (this.GKg = new DropCatchGameplayInputMgr_1.DropCatchGameplayInputMgr(this));
        this.GKg.Init?.();
        this.PKg || (this.PKg = new DropCatchGameplayRoleMgr_1.DropCatchGameplayRoleMgr(this));
        this.PKg.Init?.();
        this.AKg || (this.AKg = new DropCatchGameplayDropItemMgr_1.DropCatchGameplayDropItemMgr(this));
        this.AKg.Init?.();
        this.DKg || (this.DKg = new DropCatchGameplayCollisionMgr_1.DropCatchGameplayCollisionMgr(this));
        this.DKg.Init?.()
    }
    NKg()
    {

        this.kKg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("AddScoreRate", 1);
        this.qKg = new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("EnergyGetRate", 1)
    }
    Ready()
    {

        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "DropCatchGameplayLogic", 0, !0, void 0, !0).Id;
        this.OKg = 0
    }
    Play()
    {

        this.OKg = 1;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventShow(t.GetViewId(); t.GetRootActor(), "play_ui_music_coincatch")
    }
    End()
    {

        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe); this.sKe = TickSystem_1.TickSystem.InvalidId);
        this.OKg = 3;
        var t = this.Proxy.GetGameplayView();
        t && UiAudioModel_1.UiAudioModel.SetLoopAudioEventDestroy(t.GetViewId(); t.GetRootActor(), "play_ui_music_coincatch")
    }
    qEC(t)
    {

        this.GKg?.OnReadyTick?.(t);
        this.PKg?.OnReadyTick?.(t)
    }
    OEC(t)
    {

        this.wKg?.OnTick?.(t);
        this.xKg?.OnTick?.(t);
        this.AKg?.OnTick?.(t);
        this.GKg?.OnTick?.(t);
        this.PKg?.OnTick?.(t);
        this.UKg?.OnTick?.(t);
        this.DKg?.OnTick?.(t)
    }
    UseRoleSkill()
    {

        "Enable" === this.PKg?.GetRole()?.GetSkillState() && (this.PKg?.GetRole()?.UseSkill(); this.UKg?.ExecuteSkillCommand())
    }
    GetEnergyGetRate()
    {

        return this.qKg.GetFinalValue()
    }
    GetAddScoreRate()
    {

        return this.kKg.GetFinalValue()
    }
    GetRole()
    {

        return this.PKg?.GetRole()
    }
    GetRemainingTime()
    {

        return this.wKg?.GetRemainingTime() ?? 0
    }
    GetAddScoreRateAttr()
    {

        return this.kKg
    }
    GetEnergyGetRateAttr()
    {

        return this.qKg
    }
    GetGameplayState()
    {

        return this.OKg
    }
    Destroy()
    {

        this.End();
        this.wKg?.Destroy?.();
        this.PKg?.Destroy?.();
        this.AKg?.Destroy?.();
        this.DKg?.Destroy?.();
        this.UKg?.Destroy?.();
        this.GKg?.Destroy?.();
        this.xKg?.Destroy?.()
    }
}
exports.DropCatchGameplayLogic = DropCatchGameplayLogic;
//# sourceMappingURL=DropCatchGameplayLogic.js.map
