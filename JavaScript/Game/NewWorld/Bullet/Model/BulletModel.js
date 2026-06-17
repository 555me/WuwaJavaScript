"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletPersistentTimeScale = exports.BulletModel = exports.BulletInitParams = void 0;
const cpp_1 = require("cpp"),
    puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Time_1 = require("../../../../Core/Common/Time"),
    Queue_1 = require("../../../../Core/Container/Queue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../../Core/Entity/EntitySystem"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    TimeLimit_1 = require("../../../../Core/Performance/TimeLimit"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    StatDefine_1 = require("../../../Common/StatDefine"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    ExtraEffectMisc_1 = require("../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectMisc"),
    EntityHandle_1 = require("../../Character/EntityHandle"),
    BulletActorPool_1 = require("../BulletActorPool"),
    BulletConstant_1 = require("../BulletConstant"),
    BulletController_1 = require("../BulletController"),
    BulletLog_1 = require("../BulletStaticMethod/BulletLog"),
    BulletUtil_1 = require("../BulletUtil"),
    BulletInfo_1 = require("./BulletInfo"),
    BulletMoveInfo_1 = require("./BulletMoveInfo"),
    BulletPool_1 = require("./BulletPool"),
    BulletTraceElementPool_1 = require("./BulletTraceElementPool");
class BulletInitParams {
    constructor(t, e, l, i, o = 0, r = 0, s = 0, u = 0, n = 0, a = void 0, h = !1, _ = 0, B = void 0, d = void 0, v =
        Protocol_1.Aki.Protocol.E4s.Proto_NormalSource, f = void 0, m = void 0, g = -1, c = void 0, M = 0) {
        this.Owner = t, this.BulletRowName = e, this.InitialTransform = l, this.InitTargetLocation = i, this
            .SkillId = o, this.ParentId = r, this.TargetId = s, this.BaseTransformId = u, this.BaseVelocityId = n,
            this.Size = a, this.FromRemote = h, this.SyncType = _, this.ContextId = B, this.SkillContextId = d, this
            .Source = v, this.LocationOffset = f, this.BeginRotatorOffset = m, this.DtType = g, this.BattleContext =
            c, this.CreateSource = M
    }
}
exports.BulletInitParams = BulletInitParams;
class BulletModel extends ModelBase_1.ModelBase {
        constructor() {
            super(...arguments), this.ZHo = new Map, this.ejo = new Array, this.tjo = new Map, this.ijo = new Set,
                this.ojo = void 0, this.PatternHandleIdGen = 0, this.Y$s = 0, this.nSa = !0, this.nye = () => {
                    BulletModel.rjo.Start(), ConfigManager_1.ConfigManager.BulletConfig.PreloadCommonBulletData(),
                        BulletActorPool_1.BulletActorPool.Preload(), BulletModel.rjo.Stop()
                }, this.njo = new Map, this.sjo = t => {
                    this.njo.set(t.BulletEntityId, !0)
                }, this.ajo = new Map, this.hjo = new Map, this.ljo = new Map, this.Wng = new Map, this.jNg =
                new Set, this._jo = new Map, this.ujo = new Map, this.SelfAdaptBeHitAnim = void 0, this
                .HeavyHitAnim = void 0, this.Index2LightHitAnimMap = void 0, this.Index2HeavyHitAnimMap = void 0,
                this.cjo = new Set, this.mjo = !1, this.djo = t => {
                    if ("LevelA" === t.PlotLevel || "LevelB" === t.PlotLevel || "LevelC" === t.PlotLevel) {
                        this.mjo = !0;
                        for (const e of this.cjo) this.DestroyBullet(e, !1, 0);
                        this.cjo.clear(), this.Y8a(!0)
                    }
                }, this.Cjo = () => {
                    this.mjo && (this.Y8a(!1), this.mjo = !1)
                }, this.PersistentTimeScaleMap = new Map, this.PersistentTimeScaleId = 0, this.Jaa = 0, this
                .IsSceneBulletOwnerCreated = !1, this.ala = void 0, this.Aal = void 0, this.Osm = void 0, this.Gsm =
                void 0, this.zpe = (t, e) => {
                    var l = e?.Id ?? 0;
                    if (0 !== l) {
                        var i = this.tjo.get(l);
                        if (i && 0 < i.size)
                            for (const o of i) BulletController_1.BulletController.DestroyBullet(o.Id, !1, 0);
                        this.jNg.has(l) && this.DestroyPatternsByOwner(e)
                    }
                    i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e.Id);
                    this.Gsm.has(i) && (l = this.Gsm.get(i), this.Gsm.delete(i), this.Osm.has(l)) && this.Osm.get(l)
                        .delete(i)
                }, this.zNg = void 0, this.f7g = void 0, this.mfC = void 0, this.ffC = void 0, this.qAd = (t, e,
                l) => {
                    ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(t, l, Number(e))
                }, this.Osv = t => {
                    t.length <= 0 || ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Class, t => {
                        var e;
                        Global_1.Global.CharacterCameraManager?.IsValid() && (e = Global_1.Global
                            .CharacterCameraManager.D_GetCameraLocation(), CameraController_1
                            .CameraController.PlayWorldCameraShake(t, e, 0, BulletModel.Fsv, 1, !1))
                    })
                }, this.t31 = new TimeLimit_1.TimeLimit(1e3), this.gfC = (0, puerts_1.$ref)(UE.NewArray(UE
                    .BulletHitWorldEntityOperation)), this.CfC = new Queue_1.Queue
        }
        GetBulletEntityMap() {
            return this.ZHo
        }
        GetBulletEntityById(t) {
            return this.ZHo.get(t)
        }
        GetBulletSetByAttacker(t) {
            return this.tjo.get(t)
        }
        GetAttackerBulletIterator() {
            return this.tjo.values()
        }
        GetAttackers() {
            return this.tjo.keys()
        }
        get OnHitMaterialMsDelay() {
            return this.Y$s
        }
        get OpenHitMaterial() {
            return this.nSa
        }
        set OpenHitMaterial(t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 20, "Set Bullet Func OpenHitMaterial", ["val", t]),
                this.nSa = t
        }
        OnInit() {
            ResourceSystem_1.ResourceSystem.LoadAsync(
                "/Game/Aki/Data/Fight/BulletDataAsset/DA_CommonBullet.DA_CommonBullet", UE
                .BulletCommonDataAsset_C, t => {
                    this.ojo = t, this.Y$s = t.OnHitMaterialDelay * MathUtils_1.MathUtils.SecondToMillisecond
                }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 5, "BulletManagerTs Init Finish");
            for (let t = 0; t < BulletModel.$Ng; t++) this.ejo.push(new Set);
            return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.djo), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.PlotNetworkEnd, this.Cjo), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.RemoveEntity, this.zpe), Info_1.Info.IsBuildDevelopmentOrDebug && EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.BulletHit, this.sjo), this.gjo(), this.Osm = new Map, this
                .Gsm = new Map, !0
        }
        IsBulletHit(t) {
            return this.njo.get(t) ?? !1
        }
        Hk_() {
            for (const t of this.ZHo.values()) BulletPool_1.BulletPool.RecycleBulletEntity(t);
            this.ZHo.clear();
            for (const e of this.tjo.values()) e.clear(), this.ejo.push(e);
            this.tjo.clear(), this.ajo.clear(), this.hjo.clear()
        }
        OnLeaveLevel() {
            return this.Hk_(), BulletActorPool_1.BulletActorPool.Clear(), BulletTraceElementPool_1
                .BulletTraceElementPool.Clear(), BulletMoveInfo_1.BulletMoveInfo.StickGroundLineTrace = void 0,
                BulletMoveInfo_1.BulletMoveInfo.StickWaterLineTrace = void 0, BulletMoveInfo_1.BulletMoveInfo
                .StickWaterSphereTrace = void 0, this.fjo(), this.SceneBulletOwnerId = 0, this.hla(), this.ZNg(),
                this.StopKscBullet(), !0
        }
        OnChangeMode() {
            return this.Hk_(), !0
        }
        OnClear() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.djo), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.PlotNetworkEnd, this.Cjo), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.RemoveEntity, this.zpe), Info_1.Info.IsBuildDevelopmentOrDebug &&
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BulletHit, this.sjo), BulletModel
                .DefaultBulletSceneInteraction = void 0, this.ojo = void 0, BulletActorPool_1.BulletActorPool
                .Clear(), BulletTraceElementPool_1.BulletTraceElementPool.Clear(), this.ljo.clear(), this.Wng
                .clear(), this.jNg.clear(), this.ejo.length = 0, this.pjo(), this.SceneBulletOwnerId = 0, this
            .hla(), this.Osm?.clear(), this.Osm = void 0, this.Gsm?.clear(), this.Gsm = void 0, this
                .PatternHandleIdGen = 0, this.ZNg(), this.StopKscBullet(), !0
        }
        CreateBullet(t, e, l, i, o = 0, r, s = !1, u = 0, n, a, h, _, B = 0, d = void 0, v = void 0, f = Protocol_1.Aki
            .Protocol.E4s.Proto_NormalSource, m = void 0, g = void 0, c = -1, M = void 0, C = void 0, E = void 0,
            y = void 0, L = 0) {
            var S = this.vjo(e);
            if (!this.mjo || !S)
                if (t?.Valid) {
                    _ = _ ?? ConfigManager_1.ConfigManager.BulletConfig.GetBulletData(t, e, !0, c);
                    if (_) {
                        if (!s) {
                            var p = t.GetComponent(221),
                                I = _.Base.BornForbidTagIds;
                            if (I)
                                for (const P of I)
                                    if (p.HasTag(P)) return void BulletLog_1.BulletLog.Debug(t,
                                        "BulletModel.InitBullet中止 攻击者存在该子弹禁止生成Tag ", ["子弹名称:", e]);
                            I = _.Base.BornRequireTagIds;
                            if (I)
                                for (const w of I)
                                    if (!p.HasTag(w)) return void BulletLog_1.BulletLog.Debug(t,
                                        "BulletModel.InitBullet中止 攻击者不存在该子弹生成所需Tag", ["子弹名称:", e])
                        }
                        I = new BulletInitParams(t, e, l, i, o, r, u, 3 !== _.Base.BornPositionStandard && 2 !== _
                            .Base.BornPositionStandard ? n : 0, a, h, s, B, d, v, f, m, g, c, E, L), l = (
                            BulletModel.Mjo.Start(), BulletPool_1.BulletPool.CreateBulletEntity());
                        if (l?.Valid) {
                            var D = l.GetBulletInfo();
                            if (y) {
                                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20, "打印父子弹链", ["", Array
                                        .from(y)
                                        .join(",")
                                    ], ["当前子弹", e]), y.has(e)) return CombatLog_1.CombatLog.Error("Bullet", t,
                                    "父子弹链中存在当前子弹ID", ["父子弹链", Array.from(y)
                                        .join(",")
                                    ], ["当前子弹", e]), void BulletModel.Mjo.Stop();
                                if (D.ParentIds)
                                    for (const r of y) D.ParentIds.add(r);
                                else D.ParentIds = y
                            }
                            s && (M && D.RandomPosOffset.FromUeVector(M), C) && D.RandomInitSpeedOffset
                                .FromUeVector(C), D.Init(I, _), D.InitEntity(l), this.ZHo.set(l.Id, l),
                                BulletConstant_1.BulletConstant.OpenCreateLog && Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("Bullet", 17, "创建子弹", ...BulletLog_1.BulletLog.ToPairs(D));
                            i = D.AttackerId, o = this.tjo.get(i);
                            return (o || (r = this.ejo.pop() ?? new Set, this.tjo.set(i, r), r))
                                .add(l), this.rMc(t, e, D), EntitySystem_1.EntitySystem.Start(l), EntitySystem_1
                                .EntitySystem.Activate(l), EntitySystem_1.EntitySystem.PostActive(l), BulletModel
                                .Mjo.Stop(), BulletController_1.BulletController.AddSimpleAction(D, 1), S && this
                                .cjo.add(l.Id), l
                        }
                        Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 5,
                            "BulletModel.InitBullet error, 子弹创建 失败!", ["子弹创建者:", t.GetComponent(1)
                                ?.Owner.GetName()
                            ], ["子弹名称:", e]), BulletModel.Mjo.Stop()
                    }
                } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 5, "BulletModel.InitBullet 中止，攻击者已不存在", [
                    "子弹名称:", e
                ])
        }
        rMc(o, r, s) {
            var u = o.GetComponent(226)
                ?.BuffEffectManager;
            if (u) {
                let t = 0,
                    e = 0,
                    l = 0;
                for (const h of u.FilterById(72)) {
                    var n = h.GetBulletSizeScale(r);
                    n && (t += n[0], e += n[1], l += n[2])
                }
                var a = 0,
                    o = (a += ExtraEffectMisc_1.AdditionBulletDuration.ApplyEffects(o, r), u.FilterById(74));
                let i = 0;
                for (const _ of o) i += _.GetBulletInterval(r);
                u = 0 === t && 0 === e && 0 === l;
                u && 0 === a && 0 === i || ((o = new BulletInfo_1.BulletAdditionInfo)
                    .Init(), u || (o.SizeScale.Set(t, e, l), o.SizeScale.AdditionEqual(Vector_1.Vector
                        .OneVectorProxy)), o.DurationAddition = a, o.IntervalScale = 1 + i, s.AdditionInfo = o)
            }
        }
        DestroyBullet(t, e, l = 0, i = !1) {
            var o, r, s = this.ZHo.get(t);
            s && (s = s.GetBulletInfo(), ModelManager_1.ModelManager.CombatMessageModel?.OnBulletRemoved(s
                .BulletInitParams.SkillContextId, s.ContextId), s.NeedDestroy || (s.NeedDestroy = !0,
                BulletConstant_1.BulletConstant.OpenDestroyLog ? BulletLog_1.BulletLog.Error(s.Attacker,
                    "销毁子弹开始", ...BulletLog_1.BulletLog.ToPairs(s)) : BulletConstant_1.BulletConstant
                .OpenCreateLog && BulletLog_1.BulletLog.Debug(s.Attacker, "销毁子弹开始", ...BulletLog_1.BulletLog
                    .ToPairs(s)), o = s.BulletRowName, StatDefine_1.BATTLESTAT_ENABLED && BulletController_1
                .BulletController.GetBulletDestroyStat(o)
                .Start(), (r = BulletController_1.BulletController.GetActionCenter()
                    .CreateBulletActionInfo(13))
                .SummonChild = e, r.DestroyReason = l, r.DestroyEffectImmediately = i, this.ijo.add(t),
                BulletController_1.BulletController.GetActionRunner()
                .AddAction(s, r), StatDefine_1.BATTLESTAT_ENABLED && BulletController_1.BulletController
                .GetBulletDestroyStat(o)
                .Stop()))
        }
        DestroyAllBullet(t = !1) {
            for (var [e] of this.ZHo) this.DestroyBullet(e, t, 0)
        }
        ClearDestroyedBullets() {
            BulletModel.Ejo.Start();
            for (const o of this.ijo) {
                var t, e, l, i = this.ZHo.get(o);
                i && (l = (t = i.GetBulletInfo())
                    .AttackerId, (e = this.tjo.get(l)) ? (e.delete(i), e.size || (this.tjo.delete(l), this.ejo
                        .push(e))) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet", 5,
                        "BulletModel.DestroyBullet Warn, 获取被销毁子弹所在集合 失败！ ", ["子弹创建者Id:", l], ["子弹:", i]), (e =
                        this.GetBulletHandleById(o)) && ((l = Protocol_1.Aki.Protocol.te_.create())
                        .uVn = e, CombatMessage_1.CombatNet.Send(18449, t.Attacker, l), BulletConstant_1
                        .BulletConstant.OpenCreateLog && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 20,
                            "销毁子弹 发送协议", ...BulletLog_1.BulletLog.ToPairs(t)), this.DeregisterBullet(e)),
                    BulletConstant_1.BulletConstant.OpenCreateLog && BulletLog_1.BulletLog.Debug(t.Attacker,
                        "销毁子弹完成", ["BulletId", t.BulletRowName], ["EntityId", t.BulletEntityId]), this.ZHo
                    .delete(o), BulletModel.Sjo.Start(), BulletPool_1.BulletPool.RecycleBulletEntity(i),
                    BulletModel.Sjo.Stop())
            }
            this.ijo.clear(), BulletModel.Ejo.Stop()
        }
        GetFastMoveTrace(t, e) {
            switch (t) {
                case "Bullet_Type1":
                    return this.ojo.FastMoveTraceBullet_Type1;
                case "Bullet_Type2":
                    return this.ojo.FastMoveTraceBullet_Type2;
                case "Bullet_Type3":
                    return this.ojo.FastMoveTraceBullet_Type3;
                case "Bullet_Type1_Special":
                    return this.ojo.FastMoveTraceBullet_Type1_Special;
                case "Bullet_Type2_Special":
                    return this.ojo.FastMoveTraceBullet_Type2_Special;
                case "Bullet_OnlyBullet":
                    return this.ojo.FastMoveTraceBullet_Only_Bullet
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "找不到快速移动对应的检测类型配置", ["bulletRowName", e], [
                "profileName", t
            ])
        }
        get ObjectTypeTakeAim() {
            return this.ojo.TakeAim
        }
        get ObjectTypeObstacles() {
            return this.ojo.Obstacles
        }
        get ObjectTypeHitPoint() {
            return this.ojo.HitPoint
        }
        RegisterBullet(t, e) {
            var l, i;
            t && ({
                    W5n: l,
                    cVn: i
                } = t, this.hjo.set(e, t), this.ajo.has(l) || this.ajo.set(l, new Map), this.ajo.get(l)
                .set(i, e))
        }
        DeregisterBullet(t) {
            var e, l;
            t && (e = this.GetIdByBulletHandle(t), this.hjo.has(e) && this.hjo.delete(e), this.ajo.has(t.W5n)) && ({
                    W5n: e,
                    cVn: t
                } = t, (l = this.ajo.get(e))
                .delete(t), l.size <= 0) && this.ajo.delete(e)
        }
        GetIdByBulletHandle(t) {
            var e;
            return t ? ({
                    W5n: t,
                    cVn: e
                } = t, this.ajo.get(t)
                ?.get(e) ?? 0) : 0
        }
        GetBulletHandleById(t) {
            return this.hjo.get(t)
        }
        SendDodgeInfoPush(t, e, l, i) {
            var o;
            !t.Valid || e <= 0 || ((o = Protocol_1.Aki.Protocol.sr0.create())
                .go0 = MathUtils_1.MathUtils.NumberToLong(e), o.Mjn = MathUtils_1.MathUtils.BigIntToLong(l),
                CombatMessage_1.CombatNet.Send(19025, t, o, i))
        }
        DestroyBulletRemote(t, e) {
            var l;
            t && this.ajo.has(t.W5n) && 0 !== (l = this.GetIdByBulletHandle(t)) && (Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Bullet", 17, "销毁子弹 服务端 找到需要销毁的子弹", ["handle", t], ["entityId", l]), this
                .DeregisterBullet(t), this.DestroyBullet(l, e, 2))
        }
        NewTraceElement(t, e, l, i = 0) {
            var o = UE.NewObject(t.StaticClass());
            if (o.WorldContextObject = GlobalData_1.GlobalData.World, e)
                for (let t = 0; t < e.Num(); t++) {
                    var r = e.Get(t);
                    l?.has(r) || o.AddObjectTypeQuery(r)
                }
            return o.bTraceComplex = !1, o.bIgnoreSelf = !0, o
        }
        GetEntityIdByCustomKey(t, e, l) {
            e = e.concat(t.toString()), t = this.ljo.get(e);
            return t || (Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "获取自定义目标失败", ["Bullet", l], ["Key",
                e
            ], ["Entity", t]), 0)
        }
        SetEntityIdByCustomKey(t, e, l) {
            e = e.concat(t.toString());
            this.ljo.set(e, l), l || Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 20, "设置自定义目标失败", ["Key",
                e], ["Entity", l])
        }
        GetCustomBulletAttacker(t) {
            return this.Wng.get(t)
        }
        SetCustomBulletAttacker(t, e) {
            this.Wng.set(t, e)
        }
        RemoveCustomBulletAttacker(t) {
            return this.Wng.delete(t)
        }
        ShowBulletCollision(t = 0) {
            return this._jo.has(t) && (this._jo.get(t) ?? !1)
        }
        ShowBulletTrace(t = 0) {
            return this.ujo.has(t) && (this.ujo.get(t) ?? !1)
        }
        SetBulletCollisionDraw(t, e) {
            this._jo.set(t, e)
        }
        SetBulletTraceDraw(t, e) {
            this.ujo.set(t, e)
        }
        gjo() {
            this.SelfAdaptBeHitAnim = new Set([0, 1, 2, 3, 8, 9, 10, 11]), this.HeavyHitAnim = new Set([2, 3, 10,
                11]), this.Index2LightHitAnimMap = [8, 1, 9, 0], this.Index2HeavyHitAnimMap = [10, 3, 11, 2]
        }
        pjo() {
            this.SelfAdaptBeHitAnim = void 0, this.HeavyHitAnim = void 0, this.Index2LightHitAnimMap = void 0, this
                .Index2HeavyHitAnimMap = void 0
        }
        vjo(t) {
            return "310000001" === t
        }
        SetAllBulletTimeScale(t, e, l, i, o, r, s) {
            this.PersistentTimeScaleId--;
            var u = this.PersistentTimeScaleId;
            for (const h of this.GetBulletEntityMap()
                    .values()) {
                var n = h.GetBulletInfo();
                if (n.IsInit && !n.NeedDestroy && !n.BulletDataMain.TimeScale.TimeScaleWithAttacker) {
                    if (t) {
                        var a = n.CollisionInfo.LastFramePosition;
                        if (!a) continue;
                        if (Math.abs(a.X - t.X) > e || Math.abs(a.Y - t.Y) > e || Math.abs(a.Z - t.Z) > e) continue
                    }
                    BulletUtil_1.BulletUtil.SetTimeScale(n, l, i, o, r, 5, 0, u)
                }
            }
            return s && this.PersistentTimeScaleMap.set(u, new BulletPersistentTimeScale(t, e, Time_1.Time
                .WorldTimeSeconds, l, i, o, r, 5, u)), u
        }
        RemoveAllBulletTimeScale(t, e) {
            for (const i of this.GetBulletEntityMap()
                    .values()) {
                var l = i.GetBulletInfo();
                l.IsInit && BulletUtil_1.BulletUtil.RemoveTimeScale(l, t)
            }
            e && this.PersistentTimeScaleMap.delete(t)
        }
        fjo() {
            this.PersistentTimeScaleId = 0, this.PersistentTimeScaleMap.clear()
        }
        get SceneBulletOwnerId() {
            return this.Jaa
        }
        set SceneBulletOwnerId(t) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 17, "设置场景子弹owner", ["CreatureDataId", t]), this
                .Jaa = t
        }
        WaitSceneBulletOwnerInit() {
            const e = this.SceneBulletOwnerId;
            if (0 === e) Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17,
                "等待场景子弹owner创建失败, creatureDataId为0");
            else if (this.Aal) Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 17,
                "重复调用WaitSceneBulletOwnerInit");
            else {
                if (this.Aal = new CustomPromise_1.CustomPromise, this.hla(), this.ala = WaitEntityTask_1
                    .WaitEntityTask.Create("BulletModel.WaitSceneBulletOwnerInit", e, t => {
                        t ? this.SceneBulletOwnerId !== e ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Bullet",
                            17, "等待场景子弹owner创建返回时，creatureDataId已改变"), this.Aal?.SetResult(!1)) : (this
                            .ala = void 0, this.IsSceneBulletOwnerCreated = !0, this.Aal?.SetResult(!0),
                            this.Aal = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .SceneBulletOwnerCreated)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                            "Bullet", 17, "等待场景子弹owner创建失败"), this.Aal?.SetResult(!1))
                    }, -1), !this.IsSceneBulletOwnerCreated) return this.Aal;
                this.ala = void 0
            }
        }
        hla() {
            this.IsSceneBulletOwnerCreated = !1, this.ala && (this.ala.Cancel(), this.ala = void 0)
        }
        Y8a(t) {
            for (var [e] of this.ZHo) {
                e = this.ZHo.get(e);
                this.z8a(e, t)
            }
        }
        z8a(t, e) {
            t?.Valid && (t = t.GetBulletInfo(), EffectSystem_1.EffectSystem.SetEffectHidden(t.EffectInfo.Effect, e,
                "演出子弹特效清场"))
        }
        SummonerSummon(t, e) {
            this.Osm.has(t) || this.Osm.set(t, new Set), this.Osm.get(t)
                .add(e), this.Gsm.set(e, t)
        }
        GetSummonEntityIds(t) {
            const l = [];
            return this.Osm.has(t) && this.Osm.get(t)
                .forEach(t => {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetEntityId(t);
                    e ? l.push(e) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 72,
                        "[BulletModel] 不存在实体Id", ["CreatureDataId", t])
                }), l
        }
        SpawnPattern(t, e, l) {
            var i, o, r, s;
            return t?.Valid && e?.IsValid() && (i = t.GetComponent(1)
                    ?.Owner, r = t.GetComponent(0), s = t.GetComponent(44), i) && r && s ? t.GetComponent(14)
                ?.HasBulletPatternSkill ? ((o = UE.NewObject(UE.WorldEntityBulletContext.StaticClass(), GlobalData_1
                        .GlobalData.World))
                    .ExtraParam = l, o.OwnerActor = i, o.OwnerEntityId = t.Id, o.BulletDataTable = s
                    ?.DtKuroBulletInfo, o.Camp = r.GetEntityCamp(), (l = s.SkillTarget)
                    ?.Valid && (r = l.Entity?.GetComponent(1), o.TargetActor = r?.Owner, l = s.SkillTargetSocket) &&
                    (r = FNameUtil_1.FNameUtil.GetDynamicFName(l)) && (o.TargetSocket = r), 0 < (s = UE
                        .KuroBulletFunctionLibrary.SpawnPattern(o, e)) && this.jNg.add(t.Id), BulletConstant_1
                    .BulletConstant.OpenCreateLog && (0 < s ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet",
                        28, "创建弹幕", ["弹幕Id", s], ["弹幕DA", e.GetName()], ["拥有者实体ID", t.Id], ["拥有者名称", i
                        ?.GetName()]) : Log_1.Log.CheckError() && Log_1.Log.Error("Bullet", 28, "创建弹幕失败", [
                        "弹幕DA", e.GetName()
                    ], ["拥有者实体ID", t.Id], ["拥有者名称", i?.GetName()])), s) : (CombatLog_1.CombatLog.Error("Bullet", t,
                    "SpawnPattern失败，该实体没有弹幕子弹能力"), 0) : 0
        }
        DestroyPatternById(t) {
            t <= 0 || (BulletConstant_1.BulletConstant.OpenDestroyLog ? Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Bullet", 28, "销毁弹幕开始", ["弹幕Id", t]) : BulletConstant_1.BulletConstant.OpenCreateLog &&
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 28, "销毁弹幕开始", ["弹幕Id", t]), UE
                .KuroBulletFunctionLibrary.DestroyPattern(t), BulletConstant_1.BulletConstant.OpenCreateLog &&
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Bullet", 28, "销毁弹幕完成", ["弹幕Id", t]))
        }
        DestroyPatternsByOwner(l) {
            if (l) {
                let t = void 0,
                    e = 0;
                (t = l instanceof EntityHandle_1.EntityHandle ? (e = l.Id, l.Entity?.GetComponent(1)
                    ?.Owner) : l) && (UE.KuroBulletFunctionLibrary.DestroyPatternsByOwner(t), 0 !== e && this.jNg
                    .delete(e), BulletConstant_1.BulletConstant.OpenCreateLog) && Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("Bullet", 28, "销毁弹幕(按Owner)", ["拥有者实体ID", e], ["拥有者名称", t.GetName()])
            }
        }
        GetKuroBulletWorld() {
            return this.zNg
        }
        GetBulletHitWorldEntityManager() {
            return this.mfC
        }
        StartKuroBulletWorld(t, e = !1) {
            var l = UE.SubsystemBlueprintLibrary.GetGameInstanceSubsystem(GlobalData_1.GlobalData.GameInstance, UE
                .KuroBulletCoreSubsystem.StaticClass());
            this.zNg = l.GetBulletWorld(), this.zNg || (this.zNg = l.CreateWorld()), this.zNg ? (this.zNg
                .ForceUpdateOverlap = !0, this.zNg.OnBulletModifyBuff.Add(this.qAd), this.zNg
                .OnBulletCameraShake.Add(this.Osv), this.zNg.SetKFCAlgorithm(t), Log_1.Log.CheckInfo() && Log_1
                .Log.Info("Bullet", 28, "KuroBulletWorld创建成功")) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Bullet", 28, "KuroBulletWorld创建失败"), e && !this.mfC && (this.mfC = UE
                .BulletHitWorldEntityManager.CreateInstance(GlobalData_1.GlobalData.World), this.ffC = UE
                .NewObject(UE.BP_BulletHitWorldEntityBridge_C.StaticClass(), GlobalData_1.GlobalData
                    .GameInstance), this.mfC.SetBulletHitWorldEntityBridge(this.ffC))
        }
        StopKuroBulletWorld() {
            this.ffC && (this.ffC = void 0), this.mfC && (UE.BulletHitWorldEntityManager.DestroyInstance(), (this
                    .mfC = void 0, puerts_1.$unref)(this.gfC)
                .Empty()), this.zNg && (this.zNg.OnBulletModifyBuff.Clear(), this.zNg.OnBulletCameraShake
                .Clear(), UE.SubsystemBlueprintLibrary.GetGameInstanceSubsystem(GlobalData_1.GlobalData
                    .GameInstance, UE.KuroBulletCoreSubsystem.StaticClass())
                .DestroyWorld(), this.zNg = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Bullet", 28,
                "KuroBulletWorld销毁成功")
        }
        ZNg() {
            this.StopKuroBulletWorld(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Bullet", 28,
                "KuroBulletWorld强制销毁完成")
        }
        StartKscBullet() {
            this.f7g || (this.f7g = UE.KscBulletManager.CreateInstance(GlobalData_1.GlobalData.World))
        }
        StopKscBullet() {
            this.f7g && (UE.KscBulletManager.DestroyInstance(), this.f7g = void 0)
        }
        ProcessKuroBulletOperationList() {
            if (this.mfC) {
                this.mfC.GetOperationList(this.gfC);
                var e = (0, puerts_1.$unref)(this.gfC),
                    l = e.Num();
                for (let t = 0; t < l; t++) this.CfC.Push(e.Get(t))
            }
        }
        ProcessKuroBulletPendingOperation() {
            for (this.t31.ResetCost(); !this.CfC.Empty;) {
                var t = cpp_1.KuroTime.GetMicroseconds64(),
                    e = this.CfC.Pop();
                if (!e) break;
                this.ProcessKuroBulletOperation(e);
                e = cpp_1.KuroTime.GetMicroseconds64();
                if (this.t31.AddCost(e - t), this.t31.IsTimeLimitExceeded()) break
            }
        }
        ProcessKuroBulletOperation(t) {
            var e = t.OperationType;
            0 === e ? this.pfC(t) : 1 === e ? this.vfC(t) : 2 === e && this.IHC(t)
        }
        pfC(t) {
            var e, l = ModelManager_1.ModelManager.CharacterModel.GetHandle(t.CasterEntityId);
            l?.Valid && (l = l.Entity.GetComponent(0)) && (e = ModelManager_1.ModelManager.CharacterModel.GetHandle(
                    t.EntityId))
                ?.Valid && (e = e.Entity.GetComponent(226)) && e.AddBuff(Number(t.LongParam1), {
                    InstigatorId: l.GetCreatureDataId(),
                    PreMessageId: t.ExtraParam.MessageId,
                    Reason: "KuroBullet命中",
                    BulletMessageId: t.ExtraParam.MessageId
                })
        }
        vfC(t) {
            var e = ModelManager_1.ModelManager.CharacterModel.GetHandle(t.EntityId);
            e?.Valid && (e = e.Entity.GetComponent(68)) && e.OnHitByKuroBullet(t.CasterEntityId, Number(t
                .LongParam1), t.Location, t.ExtraParam)
        }
        IHC(t) {
            var e, l, i = ModelManager_1.ModelManager.CharacterModel.GetHandle(t.EntityId);
            i?.Valid && (e = i.Entity.GetComponent(365)) && e.CanDodge() && (e = i.Entity.GetComponent(3)) && (UE
                .AbilitySystemBlueprintLibrary.SendGameplayEventToActor(e.Actor, GameplayTagUtils_1
                    .GameplayTagUtils.GetGameplayTagById(-63529668), void 0), (e = ModelManager_1.ModelManager
                    .CharacterModel.GetHandle(t.CasterEntityId))
                ?.Valid) && ((l = e.Entity.GetComponent(0)
                    ?.GetCreatureDataId()) && this.SendDodgeInfoPush(i.Entity, l, t.LongParam1, t.ExtraParam
                    .MessageId), l = [e.Entity, i.Entity, t.ExtraParam.SkillId, t.LongParam1],
                ControllerHolder_1.ControllerHolder.SceneTeamController.EmitEvent(i.Entity, EventDefine_1
                    .EEventName.CharLimitDodge, ...l))
        }
    }(exports.BulletModel = BulletModel)
    .$Ng = 20, BulletModel.DefaultBulletSceneInteraction = void 0, BulletModel.rjo = Stats_1.Stat.Create(
        "BulletPreload"), BulletModel.Mjo = Stats_1.Stat.Create("BulletCreateEntity"), BulletModel.Ejo = Stats_1.Stat
    .Create("BulletClearDestroyed"), BulletModel.Sjo = Stats_1.Stat.Create("BulletRecycleBulletEntity"), BulletModel
    .Fsv = 100;
class BulletPersistentTimeScale {
    constructor(t, e, l, i, o, r, s, u, n) {
        this.CenterLocation = t, this.Radius = e, this.StartTime = l, this.Priority = i, this.TimeDilation = o, this
            .Curve = r, this.Duration = s, this.SourceType = u, this.TimeScaleId = n
    }
}
exports.BulletPersistentTimeScale = BulletPersistentTimeScale;
//# sourceMappingURL=BulletModel.js.map
