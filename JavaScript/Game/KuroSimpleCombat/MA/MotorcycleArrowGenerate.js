"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowGenerate = exports.GenerateGroup = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscData_1 = require("../KscData"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    KscUtil_1 = require("../KscUtil"),
    MotorcycleArrowSubModel_1 = require("./MotorcycleArrowSubModel");
class GenerateGroup {
    constructor() {
        this.GenerateList = [], this.CurGenerateIndex = 0, this.GroupStartDistance = 0, this.GroupEndDistance = 0,
            this.WaveGroupIndex = 0, this.WaveGroupId = 0, this.BossFightTime = 0, this.AliveEntityMap = new Map
    }
    IsGenerateFinish() {
        return this.CurGenerateIndex >= this.GenerateList.length
    }
    IsFinish() {
        return this.IsGenerateFinish() && 0 === this.AliveEntityMap.size
    }
    OnEntityRemove(t) {
        var s;
        return this.AliveEntityMap.has(t) && (s = this.AliveEntityMap.get(t), this.AliveEntityMap.delete(t), t =
            this.GenerateList[s]) ? [t.GenerateType, t.RefreshId, t.BuffGateBornGroup] : [0, 0, 0]
    }
    GetEndDistance() {
        var t = this.GenerateList[this.GenerateList.length - 1]?.BornDistance ?? 0;
        return this.GroupStartDistance + t
    }
}
exports.GenerateGroup = GenerateGroup;
class MotorcycleArrowGenerate {
    constructor() {
        this.GenerateGroupList = [], this.CurGenerateGroupIndex = 0, this.BornPos = Vector_1.Vector.Create(0, 0, 0),
            this.BornRotation = Rotator_1.Rotator.Create(0, 0, 0), this.RightDirection = Vector_1.Vector.Create(0,
                0, 0), this.ForwardDirection = Vector_1.Vector.Create(0, 0, 0), this.EntityMap = new Map, this
            .IsStartGenerate = !1, this.EndDistance = 0, this.EntityDeadLocationMap = new Map, this
            .DropBuffGateMap = new Map, this.CreatureIdToSplineId = new Map, this.BuffGateDescInfoMap = new Map,
            this.WaitCollectionSelect = new Set, this.WaitToNextSubLevel = !1, this.BuffGateBornGroup = new Set,
            this._A = 1, this.OnSceneMoveThreshold = () => {
                var t = KscEnv_1.KscEnv.KscWorld.SceneMovement,
                    s = t.MoveDistance;
                this.GenerateByDistance(s), this.IsGenerateFinish() ? this.StopGenerate() : this.zOf(t)
            }, this.OnSceneMoveEnd = () => {
                KscEnv_1.KscEnv.KscWorld?.SceneMovement?.OnSceneMoveThreshold.Unbind(), this.WaitToNextSubLevel = !
                    1, 0 !== this.WaitCollectionSelect.size ? KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv
                        .KscWorld, "[摩托战斗]等待藏品选择完毕再进入下一个子关卡", ["Wait", this.WaitCollectionSelect]) : this
                    .SubController.EnterNextSubLevel()
            }
    }
    SetBornRotation(t, s, e) {
        this.BornRotation.Set(t, s, e), this.BornRotation.Quaternion()
            .RotateVector(Vector_1.Vector.ForwardVectorProxy, this.ForwardDirection), this.BornRotation.Quaternion()
            .RotateVector(Vector_1.Vector.RightVectorProxy, this.RightDirection)
    }
    GetSpawnUid() {
        return this._A += 2, this._A
    }
    Clear() {
        this.GenerateGroupList.length = 0, this.CurGenerateGroupIndex = 0, this.EntityMap.clear(), this
            .BuffGateDescInfoMap.clear(), this.DropBuffGateMap.clear(), this.EntityDeadLocationMap.clear(), this
            .WaitCollectionSelect.clear(), this.WaitToNextSubLevel = !1, this.BuffGateBornGroup.clear(), KscEnv_1
            .KscEnv.KscWorld?.SceneMovement?.OnSceneMoveThreshold.Unbind(), this.StopGenerate()
    }
    IsGenerateFinish() {
        return this.CurGenerateGroupIndex >= this.GenerateGroupList.length
    }
    IsFinish() {
        return this.IsGenerateFinish() && 0 === this.EntityMap.size
    }
    GetLastGenerateGroup() {
        return this.GenerateGroupList[this.GenerateGroupList.length - 1]
    }
    GetStartDistance() {
        return this.GenerateGroupList[0]?.GroupStartDistance
    }
    CreateGenerateGroup() {
        var t = new GenerateGroup;
        return this.GenerateGroupList.push(t), t
    }
    get SubController() {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
    }
    get SubModel() {
        return this.SubController.GetModel()
    }
    zOf(t) {
        var s = this.GenerateGroupList[this.CurGenerateGroupIndex],
            s = s.GenerateList[s.CurGenerateIndex].BornDistance + s.GroupStartDistance;
        t.MoveDistanceThreshold = s
    }
    StartGenerate() {
        var t;
        this.IsStartGenerate || this.IsGenerateFinish() || (this.IsStartGenerate = !0, (t = KscEnv_1.KscEnv.KscWorld
            ?.SceneMovement) ? (t.OnSceneMoveThreshold.Bind(this.OnSceneMoveThreshold), this.zOf(t), this
            .NotifyFightRefreshNextWaveGroup()) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv
            .KscWorld, "[摩托战斗]场景移动组件为空"))
    }
    StopGenerate() {
        this.IsStartGenerate && (this.IsStartGenerate = !1, KscEnv_1.KscEnv.KscWorld?.SceneMovement
            ?.OnSceneMoveThreshold.Unbind())
    }
    GenerateByDistance(e) {
        if (!this.IsGenerateFinish()) {
            var r = this.GenerateGroupList[this.CurGenerateGroupIndex];
            for (let s = r.CurGenerateIndex; s < r.GenerateList.length; s++) {
                var i = r.GenerateList[s],
                    o = i.BornDistance + r.GroupStartDistance;
                if (!(o <= e)) break;
                {
                    let t = 0;
                    var n = MathUtils_1.MathUtils.CommonTempVector,
                        o = (this.ForwardDirection.Multiply(e - o, n), 2 === i.BornTrack ? 0 : 1 === i.BornTrack ? -
                            1 : 1);
                    this.RightDirection.Multiply(o * MotorcycleArrowSubModel_1.TRACK_HALF_WIDTH, MathUtils_1
                            .MathUtils.CommonTempVector2), 2 === i.GenerateType ? (n.FromUeVector(this.SubController
                                .GetModel()
                                .PlayerDirect), o = ConfigManager_1.ConfigManager.MotorcycleArrowConfig
                            .GetMotorFightWaveGroupById(r.WaveGroupId), n.MultiplyEqual(o?.BossFightDistance ?? 0),
                            n.AdditionEqual(this.SubController.GetModel()
                                .PlayerBornPos), o = new UE.TransformDouble(this.BornRotation.ToUeRotator(), n
                                .ToUeVector(), Vector_1.Vector.OneVectorDouble), t = this.SpawnMonsterBoss(i, o, r)
                            ) : (n.AdditionEqual(MathUtils_1.MathUtils.CommonTempVector2)
                            .AdditionEqual(this.BornPos), o = new UE.TransformDouble(this.BornRotation
                            .ToUeRotator(), n.ToUeVector(), Vector_1.Vector.OneVectorDouble), 1 === i.GenerateType ?
                            t = this.SpawnMonster(i, o, r) : 4 === i.GenerateType ? t = this.SpawnMonster(i, o, r, !
                                0) : 3 === i.GenerateType && (t = this.SpawnBuffGate(i.RefreshId, o, r.WaveGroupId))
                            ), this.EntityMap.set(t, r), r.AliveEntityMap.set(t, s), r.CurGenerateIndex++, this
                        .SendBossBornNotify(i)
                }
            }
            r.IsGenerateFinish() && (this.CurGenerateGroupIndex++, this.NotifyFightRefreshNextWaveGroup())
        }
    }
    SpawnMonster(t, s, e, r = !1) {
        var i = this.GetSpawnUid();
        let o = void 0;
        return (o = r ? ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBossRefreshById(t.RefreshId) :
                ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMonsterRefreshById(t.RefreshId)) ? this
            .SpawnMonsterByMonsterId(i, o.MonsterId, s, e) ? i : 0 : (KscLog_1.KscLog.Error("Common", 85, KscEnv_1
                .KscEnv.KscWorld, "[摩托战斗]怪物刷新配置不存在", ["Id", t.RefreshId], ["isElite", r]), 0)
    }
    SpawnMonsterByMonsterId(t, s, e, r) {
        var i, o, n, h, a = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMonsterConfigById(s);
        return a ? (i = a.MonsterTemptId, o = a.AttrConfig, (n = ControllerHolder_1.ControllerHolder
            .KuroSimpleCombatController.CurSubModel.GetEntityPathById(i)) ? ((h = MathUtils_1.MathUtils
                .CommonTempVector)
            .Set(0, 0, a.Height), e.AddToTranslation(h.ToUeVector()), h = this.SubController
            .GetMonsterExtraBuffs(), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
            .AsyncAddEntity({
                CreatureId: t,
                SimpleCombatId: i,
                AssetPath: n,
                PropertyId: o,
                Transform: e,
                Buffs: KscUtil_1.KscUtil.ToBuffParam(a.BornBuff, h),
                AttributeMap: this.SubController.GetOverrideAttrs(r, o)
            }), !0) : (KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]实体资产路径不存在", [
            "simpleCombatId", i
        ]), !1)) : (KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]怪物配置不存在", ["monsterId",
            s
        ]), !1)
    }
    SpawnMonsterBoss(t, s, e) {
        var r = this.GetSpawnUid(),
            i = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBossRefreshById(t.RefreshId);
        if (!i) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]Boss刷新配置不存在", ["Id", t
            .RefreshId
        ]), 0;
        t = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMonsterConfigById(i.MonsterId);
        if (!t) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]Boss配置不存在", [
            "monsterId", i.MonsterId
        ]), 0;
        var i = t.MonsterTemptId,
            o = t.AttrConfig,
            n = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetEntityPathById(i);
        if (!n) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]实体资产路径不存在", [
            "simpleCombatId", i
        ]), 0;
        let h = void 0;
        t.SplineId && (h = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t.SplineId, r, 2))
            ?.IsValid() && this.CreatureIdToSplineId.set(r, t.SplineId);
        var a = MathUtils_1.MathUtils.CommonTempVector,
            a = (a.Set(0, 0, t.Height), s.AddToTranslation(a.ToUeVector()), this.SubController
            .GetMonsterExtraBuffs());
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
            CreatureId: r,
            SimpleCombatId: i,
            AssetPath: n,
            PropertyId: o,
            Transform: s,
            Buffs: KscUtil_1.KscUtil.ToBuffParam(t.BornBuff, a),
            AttributeMap: this.SubController.GetOverrideAttrs(e, o),
            Spline: h,
            FinishCallback: t => {
                var s = t.GetMoveComponent();
                this.SubController.Model?.KscPlayerEntity ? s && s.IsA(UE.KSC_Move_MultiStage
                        .StaticClass()) ? s.SetTargetEntity(this.SubController.Model.KscPlayerEntity) :
                    KscLog_1.KscLog.Error("Load", 20, t, "Boss移动组件不是MultiStage") : KscLog_1.KscLog
                    .Error("Load", 20, t, "Boss设置玩家为目标时玩家还未创建???")
            }
        }), this.SubController.OnBossCreate(r, e.BossFightTime, t.Desc), r
    }
    SpawnBuffGate(t, r, s) {
        var e = this.GetSpawnUid(),
            i = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffRefreshByRefreshId(t);
        if (!i) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]buff门刷新配置不存在", ["Id",
            t]), 0;
        t = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffGateConfigById(i.BuffGateId);
        if (!t) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]buff门配置不存在", [
            "BuffGateId", i.BuffGateId
        ]), 0;
        var i = t.GateTemptId,
            o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.GetEntityPathById(i);
        if (!o) return KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]实体资产路径不存在", [
            "simpleCombatId", i
        ]), 0;
        var n = MathUtils_1.MathUtils.CommonTempVector;
        n.Set(0, 0, t.Height), r.AddToTranslation(n.ToUeVector());
        const h = KscEnv_1.KscEnv.KscWorld.SceneMovement,
            a = h.MoveDistance;
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
            CreatureId: e,
            SimpleCombatId: i,
            AssetPath: o,
            PropertyId: 0,
            Transform: r,
            Buffs: KscUtil_1.KscUtil.ToBuffParam(t.BornBuff),
            FinishCallback: t => {
                var s, e = t.GetMoveComponent();
                e && e.IsA(UE.KSC_Move_Approach.StaticClass()) && (s = this.SubController.Model
                        ?.KscPlayerEntity) && e.SetTargetEntity(s), !h.IsValid() || (e = h
                    .MoveDistance) - a <= 0 || (s = MathUtils_1.MathUtils.CommonTempVector, this
                        .ForwardDirection.Multiply(e - a, s), r.AddToTranslation(s.ToUeVector()), t
                        .SetTransformByWorld(r))
            }
        }), 0 !== t.AffectedByRate && s ? (n = ConfigManager_1.ConfigManager.MotorcycleArrowConfig
            .GetMotorFightWaveGroupById(s), i = this.MultiplyStringValues(t.DescArgs, n.Amplify), this
            .BuffGateDescInfoMap.set(e, {
                Desc: [t.Desc, i],
                BuffGateId: t.Id,
                IsDropBuffGate: void 0 === s
            })) : this.BuffGateDescInfoMap.set(e, {
            Desc: [t.Desc, t.DescArgs],
            BuffGateId: t.Id,
            IsDropBuffGate: void 0 === s
        }), e
    }
    SendBossBornNotify(t) {
        var s;
        2 !== t.GenerateType && 4 !== t.GenerateType || ((s = Protocol_1.Aki.Protocol.PHg.create())
            .vjf = this.CurGenerateGroupIndex, s.THg = t.RefreshId, s.yjf = this.SubController.GetModel()
            .SubLevelIndex, Net_1.Net.Send(29146, s))
    }
    MultiplyStringValues(t, e) {
        return 1 === (e *= KscSubControllerBase_1.DIVIDED_TEN_THOUSAND) ? t : t.map(t => {
            var s = t.includes("%"),
                t = s ? t.split("%")[0] : t,
                t = parseInt(t),
                t = Math.ceil(t * e);
            return s ? t + "%" : t.toString()
        })
    }
    NotifyFightRefreshNextWaveGroup() {
        if (!this.IsGenerateFinish()) {
            const s = Protocol_1.Aki.Protocol.djf.create();
            s.vjf = this.CurGenerateGroupIndex, Net_1.Net.Call(26098, s, t => {
                t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && KscLog_1.KscLog.Error("Common", 85,
                    KscEnv_1.KscEnv.KscWorld, "[摩托战斗]通知服务端刷新下一波次组失败", ["ErrCode", t.G9n], ["GroupIndex",
                        s.vjf
                    ])
            })
        }
    }
    OnEntityRemove(t, s, e) {
        if (this.OnBuffDropGateRemove(t), this.EntityMap.has(t)) {
            var r = this.EntityMap.get(t),
                [i, o, n] = (this.EntityMap.delete(t), r.OnEntityRemove(t));
            if (this.UpdateCurrentGroupWaveIndex(r), 2 === i) {
                this.SubController.OnBossRemove(), this.RequestMotorFightKill(r, o, !0, s !== KscData_1
                    .KscEntityRemoveReason.Destroy, e);
                var h = this.CreatureIdToSplineId.get(t);
                h && (ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(h, t, 2), this.CreatureIdToSplineId
                    .delete(t))
            } else if (4 === i) this.RequestMotorFightKill(r, o, !0, s !== KscData_1.KscEntityRemoveReason.Destroy,
                e);
            else if (1 === i) this.RequestMotorFightKill(r, o, !1, s === KscData_1.KscEntityRemoveReason.Dead, e);
            else if (3 === i) this.SubController.EffectManager.UpdateWaveDamageAmplify(r.WaveGroupId), this
                .AddBuffByBuffGate(this.BuffGateDescInfoMap.get(t), r.WaveGroupIndex, o, s, this.SubController
                    .GetModel()
                    .SubLevelIndex, n);
            else if (0 === i) return;
            this.BuffGateDescInfoMap.delete(t), this.IsFinish() && !this.SubController.GetModel()
                .IsGameOver && ((h = KscEnv_1.KscEnv.KscWorld.SceneMovement)
                    .OnSceneMoveThreshold.Bind(this.OnSceneMoveEnd), this.WaitToNextSubLevel = !0, h
                    .MoveDistanceThreshold = h.MoveDistance + this.EndDistance)
        }
    }
    RequestMotorFightKill(t, s, e, r, i) {
        var o = Protocol_1.Aki.Protocol._Pf.create(),
            r = (o.F4n = s, o.vjf = t.WaveGroupIndex, o.Xsg = e, o.Ysg = r, this.SubController.GetModel()
                .SubLevelIndex),
            r = this.GenerateUniqueId(r, t.WaveGroupIndex, s);
        this.EntityDeadLocationMap.set(r, Vector_1.Vector.Create(i)), e && this.WaitCollectionSelect.add(r), Net_1
            .Net.Call(25656, o, t => {
                t && t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && KscLog_1.KscLog.Error("Common", 85, KscEnv_1
                    .KscEnv.KscWorld, "[摩托战斗]通知服务端怪物死亡失败", ["ErrCode", t.G9n])
            })
    }
    AddBuffByBuffGate(s, t, e, r, i, o = 0) {
        if (r === KscData_1.KscEntityRemoveReason.Dead) {
            r = KscEnv_1.KscEnv.KscWorld.GetWorldAttr(5);
            if (0 !== o && r <= 0) {
                if (this.BuffGateBornGroup.has(o)) return;
                this.BuffGateBornGroup.add(o)
            }
            var r = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffGateByRefreshId(e);
            r ? (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]请求选择buff门", ["buffGateId", e]),
                o = r.buffEffect, (r = Protocol_1.Aki.Protocol.kZf.create())
                .vjf = t, r.$As = o, r.FZf = e, r.yjf = i, Net_1.Net.Call(25941, r, t => {
                    t && (t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? KscLog_1.KscLog.Error("Common", 85,
                        KscEnv_1.KscEnv.KscWorld, "[摩托战斗]请求选择buff门失败", ["ErrCode", t.G9n], [
                            "buffGateId", e
                        ]) : (KscLog_1.KscLog.Info("Common", 85, KscEnv_1.KscEnv.KscWorld,
                            "[摩托战斗]请求选择buff门成功", ["buffGateId", e]), this.SubModel?.HeadStateManager
                        .CreateMotorcycleBuffItem(s)))
                })) : KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]buff门刷新配置不存在", [
                "BuffGateId", e
            ])
        }
    }
    UpdateCurrentGroupWaveIndex(t) {
        t.IsFinish() && this.GetLastGenerateGroup() !== t && (this.SubController.GetModel()
            .CurrentGroupWaveIndex = t.WaveGroupIndex + 1, this.SubController.EffectManager
            .OnEnterNextWaveGroup())
    }
    GenerateUniqueId(t, s, e) {
        return 1e6 * e + 1e3 * t + s
    }
    CreateBuffDropGate(s, e, r, i) {
        var t = this.GenerateUniqueId(s, e, r),
            o = this.EntityDeadLocationMap.get(t);
        if (o) {
            var n = this.SubController.GetModel(),
                h = n.PlayerBornPos,
                a = this.SubController.GetModel()
                .PlayerDirect,
                _ = MathUtils_1.MathUtils.CommonTempVector,
                _ = (_.Set(o.X - h.X, o.Y - h.Y, o.Z - h.Z), MathUtils_1.MathUtils.DotProduct(a, _));
            let t = MathUtils_1.MathUtils.CommonTempVector2;
            _ < n.MotorArrowDropThreshold ? (a.Multiply(n.MotorArrowDropThreshold - _, t), t.AdditionEqual(o)) : t =
                o, t.Z = h.Z;
            a = new UE.TransformDouble(this.BornRotation.ToUeRotator(), t.ToUeVector(), Vector_1.Vector
                .OneVectorDouble), n = this.SpawnBuffGate(i, a);
            this.DropBuffGateMap.set(n, {
                SubLevelIndex: s,
                WaveGroupIndex: e,
                MonsterId: r,
                BuffGateId: i
            })
        } else KscLog_1.KscLog.Error("Common", 85, KscEnv_1.KscEnv.KscWorld, "[摩托战斗]buff门位置不存在", ["RecordId", t])
    }
    OnBuffDropGateRemove(t) {
        var s;
        this.DropBuffGateMap.has(t) && (s = this.DropBuffGateMap.get(t), this.AddBuffByBuffGate(this
            .BuffGateDescInfoMap.get(t), s.WaveGroupIndex, s.BuffGateId, KscData_1.KscEntityRemoveReason
            .Dead, s.SubLevelIndex), this.DropBuffGateMap.delete(t))
    }
    GetCurGenerateGroup() {
        return this.GenerateGroupList[this.CurGenerateGroupIndex]
    }
}
exports.MotorcycleArrowGenerate = MotorcycleArrowGenerate;
//# sourceMappingURL=MotorcycleArrowGenerate.js.map
