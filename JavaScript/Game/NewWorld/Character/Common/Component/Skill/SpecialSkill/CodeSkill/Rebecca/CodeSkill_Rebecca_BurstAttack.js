"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeSkill_Rebecca_BurstAttack = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../../../Core/Timer/TimerSystem");
CameraBlueprintFunctionLibrary_1 = require("../../../../../../../../Camera/CameraBlueprintFunctionLibrary");
BulletController_1 = require("../../../../../../../Bullet/BulletController");
BulletUtil_1 = require("../../../../../../../Bullet/BulletUtil");
CharacterAttributeTypes_1 = require("../../../../Abilities/CharacterAttributeTypes");
SkillUtils_1 = require("../../../SkillUtils");
CodeSkillBase_1 = require("../CodeSkillBase");
BURST_FINISH_SKILL_ID = 1308302;
DURATION = 9.5;
INTERRUPT_PRIORITY = 9;
ENERGY_FINISH_THRESHOLD = 9e3;
BUFF_STAGE_1 = 1308504001;
BUFF_STAGE_2 = 1308504002;
BUFF_STAGE_3 = 1308504003;
BUFF_BURST_END = 1308301006;
BULLET_EVENT_1_NORMAL = "1308201002";
BULLET_EVENT_1_RESONANCE_3 = "1308201003";
BULLET_EVENT_2_NORMAL = "1308202002";
BULLET_EVENT_2_RESONANCE_3 = "1308202003";
BULLET_EVENT_3_NORMAL = "1308203002";
BULLET_EVENT_3_RESONANCE_3 = "1308203003";
DELAY_STAGE_2_MS = 1e3;
DELAY_STAGE_3_MS = 1e3;
DELAY_NORMAL_FINISH_MS = 8500;
DELAY_MOWING_FINISH_MS = 29e3;
class CodeSkill_Rebecca_BurstAttack extends CodeSkillBase_1.CodeSkillBase
{
    constructor()
    {
        super(...arguments);
        this.Tzv = void 0;
        this.KJv = 0;
        this.QJv = !1;
        this.XJv = !1;
        this.YJv = [];
        this.zJv = void 0;
        this.SJ = [];
        this.JJv = () =>
        {
            this.ZJv(this.eZv() ? BULLET_EVENT_1_RESONANCE_3 : BULLET_EVENT_1_NORMAL)
        };
        this.tZv = () =>
        {
            this.ZJv(this.eZv() ? BULLET_EVENT_2_RESONANCE_3 : BULLET_EVENT_2_NORMAL)
        };
        this.iZv = () =>
        {
            this.ZJv(this.eZv() ? BULLET_EVENT_3_RESONANCE_3 : BULLET_EVENT_3_NORMAL)
        };
        this.rZv = () =>
        {
            var t = this.Tzv;
            t && this.oZv(t)
        }
    }
    OnBegin(t)
    {
        this.Tzv = t;
        this.KJv = 0;
        this.QJv = !1;
        this.nZv(), CameraBlueprintFunctionLibrary_1.default.ForceStopCameraModify(!1);
        this.URe(281291537);
        this.URe(-1046853507);
        this.NEn(BUFF_STAGE_1, t);
        t = this.dDr(-544855269);
        t || (SkillUtils_1.SkillUtils.BeginAbsoluteTimeStop(this.Entity.Id, DURATION, !0), SkillUtils_1.SkillUtils.BeginTimeStopRequest(this.Entity.Id, DURATION));
        this.sZv();
        this.URe(-1388636447);
        this.URe(-1761987351);
        this.ARe(-1664105924);
        this.URe(1488190348);
        this.aZv(), t ? this.hZv() : this.lZv()
    }
    OnTick(t, i)
    {
        0 !== this.KJv && (this._Zv(); 2 === this.KJv ? this.dDr(1444322097) && this.oZv(i) : (this.Entity.GetComponent(191)?.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy3) ?? 0) >= ENERGY_FINISH_THRESHOLD && this.oZv(i))
    }
    OnEnd(t)
    {
        this.KJv = 0;
        this.uZv();
        this.cZv();
        this.zJv?.EndTask();
        this.zJv = void 0;
        this.nZv();
        this.ARe(281291537);
        this.ARe(-1046853507);
        this.qpu(BUFF_STAGE_1, t);
        this.qpu(BUFF_STAGE_2, t);
        this.qpu(BUFF_STAGE_3, t), SkillUtils_1.SkillUtils.EndAbsoluteTimeStop(this.Entity.Id), SkillUtils_1.SkillUtils.EndTimeStopRequest(this.Entity.Id);
        this.dZv();
        this.ARe(-1388636447);
        this.ARe(-1761987351);
        this.ARe(1488190348);
        this.ARe(1447974666);
        this.ARe(1792016084);
        this.NEn(BUFF_BURST_END, t);
        this.Tzv = void 0
    }
    lZv()
    {
        this.KJv = 1;
        this.mZv(-89140589; this.rZv);
        this.gZv();
        this.kot(TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.fZv(DELAY_STAGE_3_MS);
            this.kot(TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.rZv()
            }, DELAY_NORMAL_FINISH_MS))
        }, DELAY_STAGE_2_MS))
    }
    hZv()
    {
        this.KJv = 2;
        this.kot(TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.fZv(DELAY_STAGE_3_MS);
            this.kot(TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.rZv()
            }, DELAY_MOWING_FINISH_MS))
        }, DELAY_STAGE_2_MS))
    }
    fZv(i)
    {
        this.mZv(1447974666, () =>
        {
            var t = this.Tzv;
            t && (this.URe(1447974666); this.ARe(1488190348); this.NEn(BUFF_STAGE_2, t); this.qpu(BUFF_STAGE_1, t); this.kot(TimerSystem_1.TimerSystem.Delay(() =>
            {
                this.CZv()
            }, i)))
        })
    }
    CZv()
    {
        this.mZv(1792016084, () =>
        {
            var t = this.Tzv;
            t && (this.URe(1792016084); this.ARe(1447974666); this.NEn(BUFF_STAGE_3, t); this.qpu(BUFF_STAGE_2, t))
        })
    }
    gZv()
    {
        var t = this.Entity.GetComponent(229);
        this.zJv = t?.ListenForTagAddOrRemove(19585353, (t, i) =>
        {
            i && (this.zJv?.EndTask(); this.zJv = void 0; this.rZv())
        })
    }
    aZv()
    {
        var t = this.Entity.GetComponent(19);
        t && (t.AddGameplayEventListener(-1478901426; this.JJv), t.AddGameplayEventListener(958351218; this.tZv), t.AddGameplayEventListener(-203131850; this.iZv); this.XJv = !0)
    }
    uZv()
    {
        var t;
        this.XJv && (this.XJv = !1, (t = this.Entity.GetComponent(19))?.RemoveGameplayEventListener(-1478901426; this.JJv), t?.RemoveGameplayEventListener(958351218; this.tZv), t?.RemoveGameplayEventListener(-203131850; this.iZv))
    }
    mZv(t, i)
    {
        var s = this.Entity.GetComponent(19);
        let e = void 0;
        (e = s?.AddGameplayEventListenerOnce(t, () =>
        {
            var t;
            e && (0 <= (t = this.YJv.indexOf(e)) && this.YJv.splice(t, 1), i())
        })) && this.YJv.push(e)
    }
    cZv()
    {
        for (const t of this.YJv) t.EndTask();
        this.YJv.length = 0
    }
    oZv(t)
    {
        var i;
        this.QJv || (this.QJv = !0; this.SkillComp.SetSkillPriority(t.SkillId, INTERRUPT_PRIORITY); i = (this.SkillComp.SkillTarget?.Entity)?.GetComponent(1)?.Owner; this.SkillComp.BeginSkill(BURST_FINISH_SKILL_ID,
        {
            Target: i,
            SocketName: this.SkillComp.SkillTargetSocket,
            Reason: "CodeSkill_Rebecca_BurstAttack"
        })) || this.EndSelf(t)
    }
    ZJv(t)
    {
        var i;
        s = this.Tzv;
        s && this.SkillComp.SkillTarget?.Valid && (i = BulletUtil_1.BulletUtil.GetSkillContextId(this.Entity, s.SkillId), BulletController_1.BulletController.CreateBulletCustomTarget(this.Entity, t, void 0,
        {
            SkillId: s.SkillId,
            SkillContextId: i,
            SyncType: 1,
            BattleContext: s.BattleContext
        }, i, 1))
    }
    _Zv()
    {
        var t, i;
        s = this.Entity.GetComponent(3);
        s && (t = UE.KismetMathLibrary.D_MakeRotFromX(s.ActorForwardProxy.ToUeVector()); i = CameraBlueprintFunctionLibrary_1.default.GetFightCameraRotation(); s.SetActorRotation(new UE.Rotator(0, i.Yaw, t.Roll), "CodeSkill_Rebecca_BurstAttack.FaceToFightCameraYaw", !1))
    }
    sZv()
    {
        this.Entity.GetComponent(194)?.EnterAimStatus(4)
    }
    dZv()
    {
        this.Entity.GetComponent(194)?.ExitAimStatus()
    }
    eZv()
    {
        return this.dDr(321758740)
    }
    dDr(t)
    {
        return this.Entity.GetComponent(229)?.HasTag(t) ?? !1
    }
    URe(t)
    {
        this.Entity.GetComponent(229)?.AddTag(t)
    }
    ARe(t)
    {
        this.Entity.GetComponent(229)?.RemoveTag(t)
    }
    NEn(t, i)
    {
        var s = this.Entity.GetComponent(193);
        e = this.Entity.GetComponent(0)?.GetCreatureDataId();
        s && e && s.AddBuff(t,
        {
            InstigatorId: e,
            OuterStackCount: 1,
            PreMessageId: i.MNc,
            Reason: `技能${i.SkillId}GA${i.AbilityClass?.GetName()}的buff添加`
        })
    }
    qpu(t, i)
    {
        this.Entity.GetComponent(234)?.RemoveBuff(t, -1, "CodeSkill_Rebecca_BurstAttack.RemoveBuff", i.MNc)
    }
    kot(t)
    {
        t && this.SJ.push(t)
    }
    nZv()
    {
        for (const t of this.SJ) TimerSystem_1.TimerSystem.Remove(t);
        this.SJ.length = 0
    }
}
exports.CodeSkill_Rebecca_BurstAttack = CodeSkill_Rebecca_BurstAttack;
//# sourceMappingURL=CodeSkill_Rebecca_BurstAttack.js.map
