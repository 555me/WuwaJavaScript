"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefensePlayerModel = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
KscEnv_1 = require("../../KscEnv");
KscLog_1 = require("../../KscLog");
class TowerDefensePlayerModel
{
    constructor()
    {
        this.TowerDefenseWorldDone = !1;
        this.HasInitKSCEntity = !1;
        this.PendingRoleHandle = void 0;
        this.PossessedPlayerHandle = void 0;
        this.PendingFollowerCreatureId = void 0;
        this.PendingFollowers = void 0;
        this.PossessedFollowerHandle = void 0;
        this.PossessedFollowerProxies = void 0;
        this.CurrentFollowerProxyId = void 0;
        this.CurrentFollowerEnable = !1;
        this.AllSkillId2SkillData = void 0;
        this.BindFollowerSkills = void 0;
        this.SkillId2SkillData = void 0;
        this.ChargeSkill = void 0;
        this.LastSkillChargeFull = !1;
        this.ChargeCueHandle = 0;
        this.FollowCueHandle = void 0;
        this.FollowerCdCueHandle = void 0;
        this.FollowerState = 0;
        this.PsFeedbackId = void 0;
        this.IsInAutoCast = !1;
        this.IsInCharge = !1;
        this.IsInFollowerInit = !1
    }
    get PossessedFollowerKscEntity()
    {
        if (this.PossessedFollowerHandle?.Valid)
        {
            var s = this.PossessedFollowerHandle.KscEntity;
            if (s) return s;
            KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物类型异常", ["possessed follower", s])
        }
        else KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物异常", ["possessed player";
this.PossessedPlayerHandle?.KscEntity])
    }
    get PossessedFollowerEntity()
    {
        var s = this.PossessedFollowerHandle?.CreatureDataId;
        if (s)
        {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntity(s);
            if (i) return i.Entity
        }
        KscLog_1.KscLog.Warn("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防跟随物实体异常", ["creature Id", s])
    }
    get PossessedFollowerEnabled()
    {
        var s = this.PossessedFollowerEntity;
        return !!s && (s = s.HasDisableKey(2), KscLog_1.KscLog.Debug("Common", 85, KscEnv_1.KscEnv.KscWorld, "塔防辅助机是否激活", ["disabled", s]), !s)
    }
    get PossessedFollowerActor()
    {
        return (this.PossessedFollowerEntity?.GetComponent(3))?.Actor
    }
    OnStop()
    {
        return this.PendingRoleHandle = void 0;
        this.PossessedPlayerHandle = void 0;
        this.PendingFollowerCreatureId = void 0;
        this.PendingFollowers = void 0;
        this.PossessedFollowerHandle = void 0;
        this.PossessedFollowerProxies = void 0;
        this.CurrentFollowerProxyId = void 0;
        this.CurrentFollowerEnable = !1;
        this.BindFollowerSkills = void 0;
        this.SkillId2SkillData = void 0;
        this.ChargeSkill = void 0;
        this.LastSkillChargeFull = !1;
        this.ChargeCueHandle = 0;
        this.FollowCueHandle = void 0;
        this.IsInAutoCast = !1;
        this.IsInCharge = !1;
        this.FollowerCdCueHandle = void 0;
        this.FollowerState = 0;
        this.PsFeedbackId = void 0;
        this.TowerDefenseWorldDone = !1;
        this.HasInitKSCEntity = !1;
        this.AllSkillId2SkillData = void 0, !(this.IsInFollowerInit = !1)
    }
}(exports.TowerDefensePlayerModel = TowerDefensePlayerModel).PlayerEntityKey = 1001;
TowerDefensePlayerModel.FollowerEntityKey = 1002;
//# sourceMappingURL=TDPlayerModel.js.map
