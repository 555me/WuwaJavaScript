"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleArrowEffectManager = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
KscEnv_1 = require("../KscEnv");
KscLog_1 = require("../KscLog");
KscSubControllerBase_1 = require("../KscSubControllerBase");
class MotorcycleArrowEffectManager
{
    constructor()
    {
        this.PlayerLevelBuff = new Map;
        this.PlayerWaveGroupBuff = new Map;
        this.Controller = void 0;
        this.MonsterBuff = new Set;
        this.MonsterLevelBuff = new Map;
        this.MonsterWaveGroupBuff = new Map;
        this.jAg = 0
    }
    static Create(e)
    {
        var r = new MotorcycleArrowEffectManager;
        return r.Controller = e, r
    }
    AddBuffEffect(e, r, o)
    {
        e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffEffectById(e);
        !e || void 0 !== r && r <= 0 || (o ? (o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(o.KscPlayerEntityId, !0, e.BuffId), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(o.MotorcycleKscEntityId, !0, e.BuffId); 1 === e.DurationType ? this.PlayerLevelBuff.set(e.BuffId, r ?? e.Param1) : 2 === e.DurationType && this.PlayerWaveGroupBuff.set(e.BuffId, r ?? e.Param1)) : (1 === e.DurationType ? this.MonsterLevelBuff.set(e.BuffId, r ?? e.Param1) : 2 === e.DurationType && this.MonsterWaveGroupBuff.set(e.BuffId, r ?? e.Param1); this.MonsterBuff.add(e.BuffId)))
    }
    OnEnterNextWaveGroup()
    {
        this.Yhg(this.PlayerWaveGroupBuff, !0);
        this.Yhg(this.MonsterWaveGroupBuff, !1)
    }
    OnEnterNextSubLevel()
    {
        this.OnEnterNextWaveGroup();
        this.Yhg(this.PlayerLevelBuff, !0);
        this.Yhg(this.MonsterLevelBuff, !1)
    }
    Yhg(e, r)
    {
        for (var [o, t] of e) t <= 1 ? (e.delete(o), r ? this.RemovePlayerBuff(o) : this.MonsterBuff.delete(o)) : e.set(o, t - 1)
    }
    RemovePlayerBuff(e)
    {
        var r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel;
        ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(r.KscPlayerEntityId, !1, e), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(r.MotorcycleKscEntityId, !1, e)
    }
    Clear()
    {
        this.PlayerLevelBuff.clear();
        this.PlayerWaveGroupBuff.clear();
        this.MonsterLevelBuff.clear();
        this.MonsterWaveGroupBuff.clear();
        this.MonsterBuff.clear();
        this.jAg = 0
    }
    GetFixValidCount(e)
    {
        var r;
        o = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffEffectById(e.b6n);
        if (o && 0 !== o.DurationType) return 1 === o.DurationType ? (r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, o.Param1 - (r.SubLevelIndex - e.yjf)) : 2 === o.DurationType ? (e = (r = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel).WaveGroupCount[r.SubLevelIndex] - r.WaveGroupCount[e.yjf] + e.vjf - r.CurrentGroupWaveIndex, o.Param1 - e) : void 0
    }
    AddPlayerBornEffect(e)
    {
        for (const o of e)
        {
            var r = this.GetFixValidCount(o);
            this.AddBuffEffect(o.b6n, r, !0)
        }
    }
    AddMonsterBornEffect(e)
    {
        for (const o of e)
        {
            var r = this.GetFixValidCount(o);
            this.AddBuffEffect(o.b6n, r, !1)
        }
    }
    UpdateWaveDamageAmplify(e)
    {
        if (this.jAg !== e)
        {
            this.jAg = e;
            e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightWaveGroupById(e);
            if (e)
            {
                var r = e.DamageIds;
                o = e.Amplify * KscSubControllerBase_1.DIVIDED_TEN_THOUSAND;
                if (0 !== r.length)
                {
                    var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.DamageIds;
                    s = KscEnv_1.KscEnv.KscWorld?.DamageData;
                    if (t && s)
                        for (const n of r)
                        {
                            var i = t.get(n);
                            i ? (KscLog_1.KscLog.Debug("Common", 86, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]更新结算倍率", ["damageId", n], ["amplify", i.Amplify * o]), s.UpdateDamageAmplify(n, i.Amplify * o)) : KscLog_1.KscLog.Error("Common", 86, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]UpdateWaveDamageAmplify失败:未找到伤害数据" + n)
                        }
                    else KscLog_1.KscLog.Error("Common", 86, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]UpdateWaveDamageAmplify失败:未初始化")
                }
            }
        }
    }
}
exports.MotorcycleArrowEffectManager = MotorcycleArrowEffectManager;
//# sourceMappingURL=MotorcycleArrowEffectManager.js.map
