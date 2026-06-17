"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    AiBehaviorTreeById_1 = require("../../../Core/Define/ConfigQuery/AiBehaviorTreeById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    LevelGeneralController_1 = require("../../LevelGamePlay/LevelGeneralController"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FlowController_1 = require("../../Module/Plot/Flow/FlowController"),
    RangeCheck_1 = require("../../Module/Util/RangeCheck"),
    PlayMontageUtils_1 = require("../../NewWorld/Character/Npc/Logics/PlayMontageUtils"),
    AiTeam_1 = require("../Team/AiTeam"),
    ScoreUpdateManager_1 = require("./ScoreUpdateManager");
class AiModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ActiveAiTeams = new Map, this.ActiveAiControllers = new Map, this
            .AiScoreManager = new ScoreUpdateManager_1.ScoreUpdateManager, this.HatredGroups = new Map, this
            .a6_ = new Map, this.Lte = 0, this.ZHu = new Map, this.OnCharHoldingHandsChanged = (e, t, i, o) => {
                0 < this.ZHu.size && this.CheckAiRemoveCondition(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "AI", 42, "[AiBehaviorTree] 牵手状态变更，检查移除条件", ["entityId", e], ["isEnter", t], ["state",
                        i], ["handType", o])
            }, this.e$u = new Map, this.WZc = new Map, this.QZc = new Map, this.wud = new Map, this.Lud =
            new Map, this.KZc = new Map, this.XZc = new Map
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharHoldingHandsChanged, this
            .OnCharHoldingHandsChanged), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharHoldingHandsChanged, this
            .OnCharHoldingHandsChanged), !0
    }
    AddAiScore(e) {
        this.AiScoreManager.AddScore(e)
    }
    RemoveObject(e) {
        this.AiScoreManager.RemoveObject(e)
    }
    GetAiTeam(e = 1) {
        let t = this.ActiveAiTeams.get(e);
        return t || ((t = new AiTeam_1.AiTeam)
            .TeamId = ++this.Lte, t.Init(e), this.ActiveAiTeams.set(e, t)), t
    }
    AddActiveAiController(i) {
        var o = i.CharAiDesignComp.Entity.Id;
        if (!this.ActiveAiControllers.has(o) && (this.ActiveAiControllers.set(o, i), i.HatredGroupId)) {
            o = i.CharActorComp.Actor.Camp;
            this.a6_.set(i, o);
            let e = this.HatredGroups.get(o),
                t = (e || (e = new Map, this.HatredGroups.set(o, e)), e.get(i.HatredGroupId));
            t || (t = new Set, e.set(i.HatredGroupId, t)), t.add(i)
        }
    }
    RemoveActiveAiController(e) {
        var t;
        this.ActiveAiControllers.delete(e.CharAiDesignComp.Entity.Id) && e.HatredGroupId && (t = this.a6_.get(
            e)) && (this.HatredGroups.get(t)
            ?.get(e.HatredGroupId)
            ?.delete(e), this.a6_.delete(e))
    }
    CheckAiRemoveCondition() {
        var e = [];
        for (const i of this.ZHu) {
            var t = i[1].RemoveCondition;
            t && LevelGeneralController_1.LevelGeneralController.CheckConditionNew(t, void 0) && e.push(i[0])
        }
        for (const o of e) Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiBehaviorTree] 覆盖AI行为树满足移除条件",
            ["Key", o]), this.ResetAiBehaviorTree(o)
    }
    SetAiBehaviorTree(e) {
        this.ZHu.has(e.Key) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
            "[AiBehaviorTree] 覆盖AI行为树标识被覆盖", ["Key", e.Key], ["CurEntityIds", this.ZHu.get(e.Key)
                ?.EntityIds
            ], ["CurBehaviorTree", this.ZHu.get(e.Key)
                ?.BehaviorTree
            ], ["NewEntityIds", e?.EntityIds], ["NewBehaviorTree", e?.BehaviorTree]);
        var t = AiBehaviorTreeById_1.configAiBehaviorTreeById.GetConfig(e.BehaviorTree);
        if (t) {
            if (e.RemoveCondition)
                if (LevelGeneralController_1.LevelGeneralController.CheckConditionNew(e.RemoveCondition,
                    void 0)) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                    "[AiBehaviorTree] 触发覆盖AI行为树时，满足移除条件，不处理", ["Entities", e.EntityIds], ["Id", e
                        .BehaviorTree
                    ]));
            this.ZHu.set(e.Key, e);
            for (const o of e.EntityIds) {
                var i = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o)
                    ?.Entity;
                i?.Valid ? i.GetComponent(52)
                    ?.ChangeAiBehaviorTree(t.BtPath) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                        "[AiBehaviorTree] 触发覆盖AI行为树时，没找到实体", ["Key", e.Key], ["PbDataId", o])
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[AiBehaviorTree] a.AI行为树查询失败", ["Entities",
            e.EntityIds
        ], ["Id", e.BehaviorTree])
    }
    ResetAiBehaviorTree(e) {
        if (this.ZHu.has(e)) {
            var t = this.ZHu.get(e);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiBehaviorTree] 重置AI行为树", ["Key", e], [
                "EntityIds", t.EntityIds
            ], ["BehaviorTree", t.BehaviorTree]);
            for (const o of t.EntityIds) {
                var i = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(o)
                    ?.Entity;
                i?.Valid ? i.GetComponent(52)
                    ?.ResetAiBehaviorTree() : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                        "[AiBehaviorTree] 触发重置AI行为树时，没找到实体", ["Key", t.Key], ["PbDataId", o])
            }
            this.ZHu.delete(e)
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiBehaviorTree] 重置AI行为树，没有指定标识", ["Key",
            e])
    }
    UpdateEntityLookAt() {
        if (Global_1.Global.BaseCharacter && (this.KZc.size || this.XZc.size)) {
            this.QZc.clear(), this.YZc(), this.zZc();
            for (const i of this.e$u)
                for (const o of i[1]) {
                    var e = this.QZc.has(o),
                        t = this.QZc.get(o);
                    if (e && t) {
                        let e = !1;
                        this.WZc.get(o.Id) !== t.Target.Id && (this.WZc.set(o.Id, t.Target.Id), this.Pud(o.Id, t
                            .Perform), e = !0), this.JZc(o, t.Target, !0, e)
                    } else this.WZc.has(o.Id) && (this.JZc(o, void 0, !1, !0), this.WZc.delete(o.Id), this.Aud(o
                        .Id))
                }
        }
    }
    YZc() {
        for (const i of this.XZc) {
            var e = i[0];
            if (this.e$u.has(e))
                for (const o of this.e$u.get(e))
                    for (const r of i[1]) {
                        var t = o.Entity?.GetComponent(1);
                        t && r.RangeCheck.MapCheckReachedPosition(t.ActorLocationProxy) && (t = ModelManager_1
                                .ModelManager.CreatureModel.GetEntityByPbDataId(r.Target))
                            ?.Valid && this.ZZc(o, t, r.Perform)
                    }
        }
    }
    zZc() {
        var e = FlowController_1.FlowController.GetFlowName();
        if (e)
            for (const i of this.KZc) {
                var t = i[0];
                if (this.e$u.has(t))
                    for (const o of i[1])
                        if (e === o.PlotName)
                            for (const r of this.e$u.get(t)) this.eed(r, o.Target, o.Perform)
            }
    }
    Pud(e, t) {
        var i, o, r, a;
        t && !this.wud.has(e) && e === (o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t
                .EntityId))
            ?.Id && (i = o?.Entity?.GetComponent(203), r = o?.Entity?.GetComponent(191), o?.Valid) && i && r &&
            (t.OverlapMontageId && t.OverlapMontageId && (o = new PlayMontageUtils_1.PlayMontageConfig(t
                        .OverlapMontageConfig?.OverlapMontageRepeatTimes ?? -1, t.OverlapMontageConfig
                        ?.OverlapMontageLoopDuration ?? -1), r = PlayMontageUtils_1.PlayMontageUtils
                    .LoadAndPlayMontageByOverlapId(r, t.OverlapMontageId, o)) && this.wud.set(e, r), t
                .FaceExpressionId) && (a = i?.ExpressionController?.ChangeFaceForExpressionFromAnimNotify(t
                .FaceExpressionId)) && this.Lud.set(e, a)
    }
    Aud(e) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e),
            i = t?.Entity?.GetComponent(203),
            o = t?.Entity?.GetComponent(191);
        t?.Valid && i && o && (this.Lud.has(e) && (t = this.Lud.get(e), i?.ExpressionController
                ?.ResetFaceForExpressionFromAnimNotify(t)), this.wud.has(e)) && (o = this.wud.get(e),
                PlayMontageUtils_1.PlayMontageUtils.ClearAndEndMontage(o, !0)), this.wud.delete(e), this.Lud
            .delete(e)
    }
    JZc(e, t, i, o) {
        var r, a;
        e.Entity?.Valid && (r = e.Entity.GetComponent(191), a = e.Entity.GetComponent(203), i && t?.Entity &&
            r ? (o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiEntityLookAt] 设置实体看向", [
                    "Key", e?.Id
                ], ["Target", t?.Id]), r.SetBlendSpaceLookAt(!0), r.SetSightLimit([-40, 40], [-18, 31])),
                i = t.Entity.GetComponent(1), a ? a.SightTarget(i, 2) : r.SetSightTargetItem(i)) : (o && (r
                    ?.ResetSightLimit(), r?.SetBlendSpaceLookAt(!1), Log_1.Log.CheckDebug()) && Log_1.Log
                .Debug("AI", 42, "[AiEntityLookAt] 清空实体看向", ["Key", e?.Id]), a ? a.SightTarget(void 0, 2) :
                r?.SetSightTargetItem(void 0)))
    }
    ZZc(e, t, i) {
        return !!(t.Entity?.GetComponent(34))
            ?.IsPlayingFlow() && (this.QZc.set(e, {
                Target: t,
                Perform: i
            }), !0)
    }
    eed(e, t, i) {
        switch (t.Type) {
            case 1:
                var o = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(Global_1.Global
                        .BaseCharacter.EntityId),
                    o = ModelManager_1.ModelManager.CreatureModel.GetEntity(o);
                o?.Valid && this.QZc.set(e, {
                    Target: o,
                    Perform: i
                });
                break;
            case 0:
                o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId);
                o?.Valid && this.QZc.set(e, {
                    Target: o,
                    Perform: i
                })
        }
    }
    EnableEntityLookAt(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiEntityLookAt] EnableEntityLookAt", ["Key", e
            .Key]), this.e$u.set(e.Key, []);
        for (const o of e.EntityIds) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o);
            t?.Valid ? (this.e$u.get(e.Key)
                .push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42, "[AiEntityLookAt] AddEntity",
                    ["PbDataId", o])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("AI", 42,
                "[AiEntityLookAt] InvalidEntity", ["PbDataId", o])
        }
        if (0 === e.OverrideLookAtType?.Type) {
            this.KZc.has(e.Key) ? this.KZc.get(e.Key)
                .length = 0 : this.KZc.set(e.Key, []);
            for (const r of e.OverrideLookAtType.CheckFlowLookAtConfigs) this.KZc.get(e.Key)
                .push({
                    PlotName: r.Flow.FlowListName + "," + r.Flow.FlowId + "," + r.Flow.StateId,
                    Target: r.Target,
                    Perform: r.EntityLookAtPerform
                })
        }
        if (0 === e.DefaultLookAtType.Type) {
            this.XZc.has(e.Key) ? this.XZc.get(e.Key)
                .length = 0 : this.XZc.set(e.Key, []);
            for (const a of e.DefaultLookAtType.BubbleEntityConfig) {
                var i = new RangeCheck_1.RangeCheck;
                this.XZc.get(e.Key)
                    .push({
                        Target: a.BubbleEntity,
                        RangeCheck: i,
                        Perform: a.EntityLookAtPerform
                    });
                for (const s of a.RangeEntities) i.MakeRange(s) || Log_1.Log.CheckError() && Log_1.Log.Error(
                    "AI", 42, "[AiEntityLookAt] 区域检测MakeRange失败", ["Key", e.Key], ["RangeId", s])
            }
        }
    }
    DisableEntityLookAt(e) {
        var t = this.e$u.get(e);
        if (t) {
            for (const i of t) this.WZc.delete(i.Id);
            this.e$u.delete(e), this.KZc.delete(e), this.XZc.delete(e), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("AI", 42, "[AiEntityLookAt] DisableEntityLookAt", ["Key", e])
        }
    }
}
exports.AiModel = AiModel;
//# sourceMappingURL=AiModel.js.map
