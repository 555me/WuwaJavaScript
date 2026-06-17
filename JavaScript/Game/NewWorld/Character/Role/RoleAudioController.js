"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleAudioController = void 0;
const ue_1 = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    RoleAudioRulesById_1 = require("../../../../Core/Define/ConfigQuery/RoleAudioRulesById"),
    SkillAudioEventAll_1 = require("../../../../Core/Define/ConfigQuery/SkillAudioEventAll"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../Module/Abilities/FormationAttributeController"),
    FormationDataController_1 = require("../../../Module/Abilities/FormationDataController"),
    CharacterUnifiedStateTypes_1 = require("../Common/Component/Abilities/CharacterUnifiedStateTypes"),
    ROLE_CHANGE_FRONT_EVENT = "scene_role_switched_front",
    DEFAULT_INTERVAL_TIME = 1e4,
    ENTER_FIGHT_DISTANCE = 1e3,
    INTERVAL_TIME = 500,
    MIN_INTERVAL_TIME = 50;
class RoleAudioCoolDownTime {
    constructor(e) {
        this.Type = 0, this.CurrentTeamTime = [0, 0, 0], this.TeamIntervalTime = 0, this.GroupId = 0, this
            .ProbabilityCooldown = {
                DefaultCooldownTime: 0,
                DefaultProbability: 1
            };
        var o = e.valueOf(),
            e = (this.Type = e, RoleAudioRulesById_1.configRoleAudioRulesById.GetConfig(o)),
            o = (this.TeamIntervalTime = e?.TeamColdTime ?? DEFAULT_INTERVAL_TIME, e?.CharacterColdTime ??
                DEFAULT_INTERVAL_TIME),
            t = (e?.PostProbability ?? 100) / 100;
        if (this.ProbabilityCooldown = {
                DefaultCooldownTime: o,
                DefaultProbability: t
            }, this.GroupId = 0, e) switch (e.GroupID) {
            case 1:
                this.GroupId = 1;
                break;
            case 2:
                this.GroupId = 2;
                break;
            case 3:
                this.GroupId = 4;
                break;
            case 4:
                this.GroupId = 8;
                break;
            default:
                this.GroupId = 0
        }
    }
    RefreshCoolDownTime(e, o = !0) {
        ModelManager_1.ModelManager.GameAudioModel?.UpdateAudioCooldownRecord(e, this.Type, this.ProbabilityCooldown
            .DefaultProbability, this.ProbabilityCooldown.DefaultCooldownTime, o)
    }
    CheckCoolDownTime(e, o, t = !0, i = !0) {
        var r = !0,
            l = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItems();
        if (!l) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
            "[CheckAndUpdateCoolDownTime] GetTeamItems失败"), !1;
        let s = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        for (const a of l)
            if (a.GetConfigId === e) {
                s = a.GetPlayerId();
                break
            } let n = 0;
        return ModelManager_1.ModelManager.GameModeModel.IsMulti && (n = (ModelManager_1.ModelManager.OnlineModel
            .GetCurrentTeamListById(s)
            ?.PlayerNumber ?? 1) - 1) < 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
            "[CheckAndUpdateCoolDownTime] GetCurrentTeamListById失败"), !1) : (r = (l = Time_1.Time.Now - this
                .CurrentTeamTime[n]) >= this.TeamIntervalTime, l < this.TeamIntervalTime && i && Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[CheckAndUpdateCoolDownTime] PostEvent 队伍CD中，取消触发角色语音", ["RoleId", e], ["AudioType",
                    RoleAudioController.GetRoleAudioTypeDesc(this.Type)
                ], ["剩余时间/秒", (this.TeamIntervalTime - l) / CommonDefine_1.MILLIONSECOND_PER_SECOND], ["CD/秒",
                    this.TeamIntervalTime / CommonDefine_1.MILLIONSECOND_PER_SECOND
                ]), (r = r && (ModelManager_1.ModelManager.GameAudioModel?.CheckAudioProbabilityInfo(o, this
                .Type, this.ProbabilityCooldown, !1, i) ?? !1)) && t && (this.CurrentTeamTime[n] = Time_1.Time
                .Now, this.RefreshCoolDownTime(o, i)), r)
    }
}
class RoleAudioController extends ControllerBase_1.ControllerBase {
    static sca() {
        for (const o of [0, 1001, 1002, 1003, 10041, 10042, 1005, 1006, 1007, 2001, 2002, 2004, 2005, 2006,
                2007, 2008, 1008
            ]) this.aca.set(o, new RoleAudioCoolDownTime(o));
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("FixHookSkillList"),
            e = (e && (this.Ysu = [], this.Ysu.push(...e)), CommonParamById_1.configCommonParamById
                .GetIntArrayConfig("SuperSprintStartSkillList")),
            e = (e && (this.zsu = [], this.zsu.push(...e)), CommonParamById_1.configCommonParamById
                .GetIntArrayConfig("SuperSprintEndSkillList")),
            e = (e && (this.Jsu = [], this.Jsu.push(...e)), SkillAudioEventAll_1.configSkillAudioEventAll
                .GetConfigList());
        if (e?.length && 0 < e.length)
            for (const t of e) this.p6g.add(t.Id)
    }
    static OnInit() {
        return this.sca(), this.Tjp(), this.Sir = (CommonParamById_1.configCommonParamById.GetIntConfig(
                "LowEndurancePercent") ?? 0) / 1e4, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CharUseSkill, this.ero), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole,
                this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenTreasureBox, this.yir),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe),
            FormationAttributeController_1.FormationAttributeController.AddValueListener(1, this.Pni), Net_1.Net
            .Register(25832, this.fIm), !0
    }
    static OnTick() {
        return this.BKa ? (this.bKa(), this.Pln = Time_1.Time.Now) : Global_1.Global.BaseCharacter && this
            .n$t && ModelManager_1.ModelManager.GameModeModel.WorldDone && !ModelManager_1.ModelManager
            .GameModeModel.IsTeleport && (this.n$t?.MoveComp?.IsMoving ? this.Phn = MIN_INTERVAL_TIME : this
                .Phn = INTERVAL_TIME, Time_1.Time.Now - this.Pln < this.Phn || (this.Pln = Time_1.Time.Now, this
                    .SetUpdateAudioDynamicTrace())), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill, this.ero), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OpenTreasureBox, this.yir), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe), FormationAttributeController_1
            .FormationAttributeController.RemoveValueListener(1, this.Pni), Net_1.Net.UnRegister(25832), !0
    }
    static SetUpdateAudioDynamicTrace(e = !1) {
        this.qKa = e, this.BKa || (this.BKa = !0, this.OKa = !1)
    }
    static bKa() {
        var e = ue_1.KuroAudioStatics.GetAudioEnvironmentSubsystem(Info_1.Info.World);
        e ? this.OKa ? (e?.DynamicReverbApply(), this.OKa = !1, this.BKa = !1, this.qKa && this
            .SetUpdateAudioDynamicTrace(!0)) : this.n$t ? (e?.D_DynamicReverbTrace(this.n$t.ActorLocation,
            this.qKa), this.qKa = !1, this.OKa = !0) : this.BKa = !1 : (this.OKa = !1, this.BKa = !1)
    }
    static PlayRoleAudio(e, o, t) {
        var i = e?.GetComponent(3),
            r = e?.GetComponent(205),
            l = r?.GetAkComponent();
        return e && i && r && l && r.IsConfig() ? (2004 === o && this.Rjp(e), this.xzs(i.CreatureData
            .GetPbDataId(), e.Id, l, o, RoleAudioController.GetRoleAudioConfig(r.GetConfig(), o), t)) : 0
    }
    static xzs(e, o, t, i, r, l) {
        var s, n = this.aca.get(0);
        return n?.CheckCoolDownTime(e, o, !1, !1) ? this.n$t?.Entity.GetComponent(50)
            ?.IsInRoll() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[RoleAudio] PostEvent 特殊移动模式下不触发角色语音", ["RoleId", e], ["Event", r], ["Owner", t.GetOwner()
                    ?.GetName()
                ], ["AudioType", RoleAudioController.GetRoleAudioTypeDesc(i)]), 0) : (s = this.aca.get(i)) ? s
            .GroupId & RoleAudioController.gIm ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                "[RoleAudio] PlayRoleAudio语音类型当前被禁用", ["RoleId", e], ["AudioType", RoleAudioController
                    .GetRoleAudioTypeDesc(i)
                ], ["IgnoreGroup", s.GroupId], ["CurrentIgnoreType", RoleAudioController.gIm]), 0) : !r || r
            .length < 1 ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 42,
                "[RoleAudio] event为空 在尝试播放角色未配置的语音", ["RoleId", e], ["Event", r], ["Owner", t.GetOwner()
                    ?.GetName()
                ], ["AudioType", RoleAudioController.GetRoleAudioTypeDesc(i)]), 0) : s.CheckCoolDownTime(e, o) ?
            (n?.RefreshCoolDownTime(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[RoleAudio] PostEvent 触发角色语音", ["RoleId", e], ["Event", r], ["Owner", t.GetOwner()
                        ?.GetName()
                    ], ["AudioType", RoleAudioController.GetRoleAudioTypeDesc(i)]), l ? AudioSystem_1
                .AudioSystem.PostEvent(r, t, {
                    CallbackMask: 1,
                    CallbackHandler: (e, o) => {
                        l(e, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                            "[RoleAudio] 语音播放完成回调", ["Event", r])
                    }
                }) : AudioSystem_1.AudioSystem.PostEvent(r, t)) : 0 : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Audio", 42, "[RoleAudio] IntervalCoolDownTimeMap没注册音频配置数据", ["AudioType",
                    RoleAudioController.GetRoleAudioTypeDesc(i)
                ]), 0) : 0
    }
    static RefreshPlayAudioCooldownTime(e, o) {
        var t = this.aca.get(e);
        t ? (t.RefreshCoolDownTime(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
            "[RoleAudio] PostEvent 重置语音CD", ["Event", o], ["AudioType", RoleAudioController
                .GetRoleAudioTypeDesc(e)
            ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42,
            "[RoleAudio] IntervalCoolDownTimeMap没注册音频配置数据", ["AudioType", RoleAudioController
                .GetRoleAudioTypeDesc(e)
            ])
    }
    static OnPlayerIsHit(e) {
        TimerSystem_1.TimerSystem.Next(() => {
            this.PlayRoleAudio(e, 2007)
        })
    }
    static OnPlayerEnterFight(e, o) {
        o < ENTER_FIGHT_DISTANCE || e.Id !== Global_1.Global.BaseCharacter?.EntityId ? Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Audio", 42, "[RoleAudio] 触发进战语音距离不满足或非前台角色", ["Dist", o], ["Id", e.Id], ["Global",
                Global_1.Global.BaseCharacter?.EntityId
            ]) : this.PlayRoleAudio(e, 2006)
    }
    static OnMoveStateChange(e, o) {
        switch (e) {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Glide:
                this.PlayRoleAudio(o, 1002);
                break;
            case CharacterUnifiedStateTypes_1.ECharMoveState.KnockUp:
                this.PlayRoleAudio(o, 2008);
                break;
            case CharacterUnifiedStateTypes_1.ECharMoveState.FastClimb:
                TimerSystem_1.TimerSystem.Next(() => {
                    this.PlayRoleAudio(o, 1001)
                })
        }
        this.Zsu(e, o)
    }
    static OnPlayerDies(e) {
        var o = e?.GetComponent(3),
            t = e?.GetComponent(205),
            i = t?.GetAkComponent();
        e && o && t && i && t.IsConfig && e.Id === Global_1.Global.BaseCharacter?.EntityId && (AudioSystem_1
            .AudioSystem.PostEvent(t.GetDeathEvent(), i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
            "Audio", 42, "[RoleAudio] PostEvent 触发角色语音", ["RoleId", o.CreatureData.GetPbDataId()], ["Event",
                t.GetDeathEvent()
            ], ["Owner", i.GetOwner()
                ?.GetName()
            ])
    }
    static OnPlayAccelerateAudio(e, o, t, i, r) {
        FormationDataController_1.FormationDataController.GlobalIsInFight ? Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Audio", 42, "[RoleAudio] 处于战斗状态，不触发加速语音", ["RoleId", e?.GetComponent(3)
                ?.CreatureData.GetPbDataId()
            ]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudio] 检查是否触发加速语音", ["MoveState",
                    o
                ], ["PositionState", t], ["movementMode", i], ["CustomMode", r]), o ===
                CharacterUnifiedStateTypes_1.ECharMoveState.Sprint && (this.iau = RoleAudioController
                    .PlayRoleAudio(e, 1008, () => {
                        this.iau = 0
                    })))
    }
    static Zsu(e, o) {
        var t;
        0 !== this.iau && 0 === this.iau && (t = o.GetComponent(114)
            .PositionState, e !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint) && (AudioSystem_1
            .AudioSystem.ExecuteAction(this.iau, 0, {
                TransitionDuration: 1e3
            }), this.iau = 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42,
            "[RoleAudio] PostEvent 打断角色加速语音", ["RoleId", o?.GetComponent(3)
                ?.CreatureData.GetPbDataId()
            ], ["MoveState", e], ["PositionState", t])
    }
    static Tjp() {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("DodgeProgressionAudioResetList"),
            o = CommonParamById_1.configCommonParamById.GetStringArrayConfig("DodgeProgressionAudioEventList"),
            t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("DodgeProgressionAudioTimesList");
        o && t && e && (this.Il0 = [], this.wjp = [], this.Tl0 = [], this.Il0.push(...e), this.wjp.push(...o),
            this.Tl0.push(...t))
    }
    static Rjp(e) {
        if (this.Il0 && 0 !== this.Il0.length && this.wjp && 0 !== this.wjp.length && this.Tl0 && 0 !== this.Tl0
            .length) {
            var t = e?.GetComponent(205),
                i = t?.GetAkComponent();
            if (e && t && i) {
                var t = Time_1.Time.Now,
                    r = t - this.bjp,
                    l = this.Il0[this.Rl0] ?? this.Il0[0];
                0 < this.bjp && l <= r && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
                    "[RoleAudio] 距离上一次闪避时间过久，重置闪避叠层", ["RoleId", e.GetComponent(3)
                        ?.CreatureData.GetPbDataId()
                    ], ["LastLevelIndex", this.Rl0], ["LastTimes", this.Pjp], ["ResetTime", l], [
                        "SubTime", r
                    ]), this.Pjp = 0);
                let o = 0;
                for (let e = this.Tl0.length - 1; 0 <= e; e--)
                    if (this.Pjp >= this.Tl0[e]) {
                        o = e;
                        break
                    } var s = this.wjp[o];
                AudioSystem_1.AudioSystem.PostEvent(s, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio",
                    42, "[RoleAudio] 播放闪避递进音效", ["RoleId", e.GetComponent(3)
                        ?.CreatureData.GetPbDataId()
                    ], ["Level", o], ["Event", s], ["CurrentDodgeTimes", this.Pjp], ["ResetTime", l], [
                        "SubTime", r
                    ]), this.Pjp++, this.Rl0 = o, this.bjp = t
            }
        }
    }
    static ResetDodgeAudioLevel() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudio] 重置闪避叠层", ["LastLevelIndex", this
            .Rl0], ["LastTimes", this.Pjp]), this.Pjp = 0
    }
    static CheckSkillAudioId(e) {
        return this.p6g.has(e)
    }
    static GetRoleAudioConfig(e, o) {
        switch (o) {
            case 1001:
                return e.FastClimbEvent;
            case 1002:
                return e.EnterGlideEvent;
            case 1003:
                return e.ClimbLeapEvent;
            case 1005:
                return e.UseExploreHookEvent;
            case 1006:
                return e.ScanTreasureBoxEvent;
            case 1007:
                return e.OpenTreasureBoxEvent;
            case 2001:
                return e.VisionMorphEvent;
            case 2002:
                return e.VisionSummonEvent;
            case 2004:
                return e.ExtremeDodgeEvent;
            case 2005:
                return e.ParryEvent;
            case 2006:
                return e.EnterBattleEvent;
            case 2007:
                return e.UnderAttackEvent;
            case 2008:
                return e.KnockUpEvent;
            case 1008:
                return e.AccelerateEvent;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 42, "[RoleAudio] 错误的类型", ["type", o]),
                    ""
        }
    }
    static GetRoleAudioTypeDesc(e) {
        switch (e) {
            case 0:
                return "全局";
            case 1001:
                return "快速攀爬";
            case 1002:
                return "滑翔";
            case 1003:
                return "跨越";
            case 10041:
            case 10042:
                return "体力变化";
            case 1005:
                return "使用钩锁技能";
            case 1006:
                return "扫描到宝箱";
            case 1007:
                return "开宝箱";
            case 2001:
                return "幻象变身";
            case 2002:
                return "幻象召唤";
            case 2004:
                return "闪避";
            case 2005:
                return "弹反";
            case 2006:
                return "进战";
            case 2007:
                return "受击";
            case 2008:
                return "被击飞";
            case 1008:
                return "加速"
        }
        return "未定义"
    }
}
exports.RoleAudioController = RoleAudioController, (_a = RoleAudioController)
    .Ysu = void 0, RoleAudioController.zsu = void 0, RoleAudioController.Jsu = void 0, RoleAudioController.n$t = void 0,
    RoleAudioController.rau = void 0, RoleAudioController.Sir = 0, RoleAudioController.p6g = new Set,
    RoleAudioController.aca = new Map, RoleAudioController.Phn = INTERVAL_TIME, RoleAudioController.Pln = 0,
    RoleAudioController.OKa = !1, RoleAudioController.BKa = !1, RoleAudioController.qKa = !1, RoleAudioController.gIm =
    0, RoleAudioController.fIm = e => {
        RoleAudioController.gIm = e.cMm, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42,
            "[RoleAudio] OnUpdateAudioIgnoreNotify 变更语音忽略组", ["IgnoreType", RoleAudioController.gIm])
    }, RoleAudioController.ero = (e, o, t) => {
        e = EntitySystem_1.EntitySystem.Get(e);
        e && (!_a.Ysu?.includes(o) && 210001 !== o || _a.PlayRoleAudio(e, 1005), _a.zsu?.includes(o) && _a
                .OnPlayAccelerateAudio(e, CharacterUnifiedStateTypes_1.ECharMoveState.Sprint,
                    CharacterUnifiedStateTypes_1.ECharPositionState.Ground), _a.Jsu?.includes(o)) && _a
            .RefreshPlayAudioCooldownTime(0, e.Id)
    }, RoleAudioController.Crl = [], RoleAudioController.grl = [], RoleAudioController.dLe = () => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudio] 随队伍预加载角色Foley和脚步声音效"), _a.grl.length = 0, _a
            .grl.push(..._a.Crl), _a.Crl.length = 0;
        for (const t of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) {
            var e, o = t.Entity?.CheckGetComponent(205);
            o?.IsConfig() && ((e = o.GetFootstepEvent()) && !_a.Crl.includes(e) && _a.Crl.push(e), e = o
            .GetFoleyEvent()) && !_a.Crl.includes(e) && _a.Crl.push(e)
        }
        for (const i of _a.grl) _a.Crl.includes(i) || AudioSystem_1.AudioSystem.ReleaseAudioEvent(i);
        for (const r of _a.Crl) _a.grl.includes(r) || AudioSystem_1.AudioSystem.PreloadAudioEvent(r)
    }, RoleAudioController.xie = (e, o) => {
        _a.n$t = e.Entity?.CheckGetComponent(3), _a.rau = e.Entity?.CheckGetComponent(205), _a.rau?.IsConfig() &&
            AudioSystem_1.AudioSystem.SetState("role_name", _a.rau.GetConfigName());
        e = _a.rau?.GetAkComponent();
        e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[RoleAudio] PostEvent 角色进场语音事件", ["RoleId", _a.n$t
            ?.CreatureData.GetPbDataId()
        ], ["Event", ROLE_CHANGE_FRONT_EVENT], ["Owner", e.GetOwner()
            ?.GetName()
        ]), AudioSystem_1.AudioSystem.PostEvent(ROLE_CHANGE_FRONT_EVENT, e))
    }, RoleAudioController.yir = () => {
        _a.n$t && _a.PlayRoleAudio(_a.n$t.Entity, 1007)
    }, RoleAudioController.Pni = (o, t, i) => {
        if (!(1 !== o || i < t || ModelManager_1.ModelManager.SceneTeamModel?.ChangingRole)) {
            o = FormationAttributeController_1.FormationAttributeController.GetMax(1);
            if (!(t / o > _a.Sir)) {
                var t = _a.rau?.GetAkComponent(),
                    r = _a.rau?.GetLowStrengthEvent();
                if (_a.n$t && t && r) {
                    var l = _a.aca.get(10041),
                        s = _a.aca.get(10042);
                    if (l && s) {
                        var n = _a.n$t.CreatureData.GetPbDataId(),
                            a = _a.n$t.Entity.Id;
                        if (l.CheckCoolDownTime(n, a, !1, !1) && s.CheckCoolDownTime(n, a, !1, !1)) {
                            let e = !1;
                            (e = (i / o > _a.Sir ? l : s)
                                .CheckCoolDownTime(n, a, !0)) && _a.xzs(_a.n$t.CreatureData.GetPbDataId(), a, t, 10041,
                                r)
                        }
                    }
                }
            }
        }
    }, RoleAudioController.iau = 0, RoleAudioController.Il0 = void 0, RoleAudioController.Tl0 = void 0,
    RoleAudioController.wjp = void 0, RoleAudioController.bjp = 0, RoleAudioController.Rl0 = 0, RoleAudioController
    .Pjp = 0;
//# sourceMappingURL=RoleAudioController.js.map
