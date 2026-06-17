"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueSubController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IQuest_1 = require("../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    InputController_1 = require("../../Input/InputController"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscData_1 = require("../KscData"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    ActivityPlayerHpHandle_1 = require("./ActivityPlayerHpHandle"),
    SurvivorsRogueEntityRedirectFilter_1 = require("./SurvivorsRogueEntityRedirectFilter"),
    SurvivorsRogueSubModel_1 = require("./SurvivorsRogueSubModel");
class SurvivorsRogueSubController extends KscSubControllerBase_1.KscSubControllerBase {
    constructor() {
        super(...arguments), this.gAd = void 0, this.dZr = void 0, this.cBe = void 0, this.EYc =
            new SurvivorsRogueEntityRedirectFilter_1.SurvivorsRogueEntityRedirectFilter, this.xem =
            new ActivityPlayerHpHandle_1.ActivityPlayerHpHandle, this.jUd = (e, r) => {
                r = MathUtils_1.MathUtils.LongToNumber(r.oTs);
                this.GetModel()
                    .GoldNum !== r && (this.GetModel()
                        .GoldNum = r, KscEnv_1.KscEnv.KscWorld?.SetWorldAttr(2, r))
            }, this.HUd = (e, r) => {
                r = MathUtils_1.MathUtils.LongToNumber(r.oTs);
                this.cFd(r)
            }
    }
    CreateModel() {
        this.SubModel = new SurvivorsRogueSubModel_1.SurvivorsRogueSubModel
    }
    GetModel() {
        return this.SubModel
    }
    IsTargetMap(e) {
        return 41 === e
    }
    OnInitMap() {
        var e = new UE.DamageConfig;
        e.PcFontSizeScale = .6, e.MobileFontSizeScale = .9, e.MaxDamagePerFrame = 1, ControllerHolder_1
            .ControllerHolder.DamageUiController.SetUeDamageConfig(e, !0), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("SurvivorsRogue", 17, "SurvivorsRogueSubController OnInitMap")
    }
    OnMapLoaded() {
        this.InitBulletWorld();
        var e = ResourceSystem_1.ResourceSystem.Load(SurvivorsRogueSubModel_1.SurvivorsRogueSubModel
                .BulletDtPath, UE.DataTable),
            r = (e?.IsValid() ? this.GetModel()
                .BulletDataTable = e : Log_1.Log.CheckError() && Log_1.Log.Error("SurvivorsRogue", 17,
                    "加载子弹DT失败"), ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld());
        r && e && r.AddCommonBulletDataTable(e), this.dFd()
    }
    OnWorldDone() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17,
            "SurvivorsRogueSubController OnWorldDone");
        var e, r = ModelManager_1.ModelManager.BulletModel.GetKuroBulletWorld(),
            t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity,
            r = (t?.Valid ? (e = t.Entity.GetComponent(3)
                    .ActorLocation, r?.EnableFlatGroundByAbovePoint(e), this.gAd = t, this.dZr = t.Entity
                    .GetComponent(224), this.cBe = t.Entity.GetComponent(45)) : KscLog_1.KscLog.Warn("Common",
                    17, KscEnv_1.KscEnv.KscWorld, "Ksc找不到玩家角色,未设置地面坐标"), this.xem.Init(), this.GetModel()
                .KscPlayerHeadStateData);
        r && this.xem.OnPlayerHpChange(r)
    }
    OnWorldReset() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 17,
                "SurvivorsRogueSubController OnWorldReset"), this.ClearBulletWorld(), this.gAd = void 0, this
            .dZr = void 0, this.mFd(), this.xem.Clear()
    }
    OnEntityRemoved(e, r) {
        var t = this.Model.GetLogicProxy(e.CreatureDataId),
            o = this.GetModel()
            .WeaponKscEntities;
        for (let e = 0; e < o.length; e++)
            if (o[e].EntityId_ === t) {
                o.splice(e, 1);
                break
            } var i = this.GetModel()
            .GetEntity(e.CreatureDataId);
        if (i) {
            1 === i.EntityType && ConfigManager_1.ConfigManager.SurvivorsRogueConfig.IsBoss(i.TemplateId) &&
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRogueBossTrackedMarkerUpdate,
                    t, !1);
            var s = Protocol_1.Aki.Protocol.RWc.create(),
                n = Protocol_1.Aki.Protocol.Gks.create(),
                n = (n.X = e.Location.X, n.Y = e.Location.Y, n.Z = e.Location.Z, s.DJc = n, FNameUtil_1
                    .FNameUtil.GetDynamicFName(e.ReasonName.toString()));
            switch (n) {
                case KscData_1.KscEntityRemoveReason.Dead:
                    2 === i.EntityType ? (a = Protocol_1.Aki.Protocol.XNd.create(), s.KNd = a, this.Fom()) : ((
                            a = Protocol_1.Aki.Protocol.e2d.create())
                        .F4n = e.KillerId, s.Xkd = a);
                    break;
                case KscData_1.KscEntityRemoveReason.Coin:
                    var a = Protocol_1.Aki.Protocol.t2d.create();
                    s.Ykd = a;
                    break;
                default:
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60,
                        "移除幸存者实体失败: 未处理移除原因", ["creatureDataId", e.CreatureDataId], ["reasonName", e
                            .ReasonName
                        ]))
            }
            r[e.CreatureDataId] = s
        }
    }
    Fom() {
        TimerSystem_1.TimerSystem.Next(() => {
            var e = [];
            this.GetModel()
                .GetAllEntities(e);
            for (const r of e) 1 === r.EntityType ? ControllerHolder_1.ControllerHolder
                .KuroSimpleCombatController.RemoveEntityByReasonType(r.Uid, 0) : 4 !== r.EntityType &&
                3 !== r.EntityType || ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
                .RemoveEntityByReasonType(r.Uid, 4)
        })
    }
    CreateEntityFilter() {
        this.RedirectFilter = this.EYc
    }
    GetPossessedPlayerEntity() {
        return this.gAd
    }
    AddInputLayer() {
        var e, r;
        return this.BMd() && this.RemoveInputLayer(), (e = InputController_1.InputController.CreateInputLayer(
            8)) ? ((r = this.GetPossessedPlayerEntity()) ? InputController_1.InputController.AddInputLayer(r
            .Id, e) : KscLog_1.KscLog.Error("Input", 28, KscEnv_1.KscEnv.KscWorld,
            "幸存者肉鸽输入层加入异常,无法绑定实体"), !0) : (KscLog_1.KscLog.Error("Input", 28, KscEnv_1.KscEnv.KscWorld,
            "幸存者肉鸽输入层加入异常"), !1)
    }
    RemoveInputLayer() {
        var e = this.BMd();
        return e ? (InputController_1.InputController.RemoveInputLayer(e), e.Clear(), !0) : (KscLog_1.KscLog
            .Error("Input", 28, KscEnv_1.KscEnv.KscWorld, "幸存者肉鸽输入层移除异常"), !1)
    }
    BMd() {
        var e = this.GetPossessedPlayerEntity();
        if (e) return InputController_1.InputController.GetInputLayer(e.Id, 8)
    }
    AddKscPlayerEntity() {
        this.AddInputLayer()
    }
    OnPlayerEntityCreated() {
        super.OnPlayerEntityCreated();
        var e, r = this.GetModel(),
            t = (r.KscPlayerEntityId = r.KscPlayerEntity?.EntityId_ ?? 0, r.KillComboStage);
        t <= 0 || (e = ModelManager_1.ModelManager.SurvivorsRogueModel.CurComboConfig) && (e = e.PlayerBuffIds[
                t - 1]) && r.KscPlayerEntity && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
            .ModifyBuffAsync(r.KscPlayerEntity.EntityId_, !0, e)
    }
    SyncPlayerTransform() {
        if ((this.GetModel()
                .KscPlayerEntity || !(this.GetModel()
                    .WeaponKscEntities.length <= 0)) && this.gAd?.Valid) {
            var e = this.gAd.Entity.GetComponent(3)
                .Actor.D_GetTransform();
            this.GetModel()
                .KscPlayerEntity?.SetTransformByWorld(e);
            for (const r of this.GetModel()
                    .WeaponKscEntities) r.SetTransformByWorld(e)
        }
    }
    OnWeaponCreated(e) {
        var r, t = this.GetModel(),
            t = (t.WeaponKscEntities.push(e), t.KillComboStage);
        t <= 0 || (r = ModelManager_1.ModelManager.SurvivorsRogueModel.CurComboConfig) && (r = r.WeaponBuffIds[
            t - 1]) && ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.ModifyBuffAsync(e
            .EntityId_, !0, r)
    }
    ExecSkillAction() {
        var e = this.SubModel.KscPlayerEntity;
        if (e) {
            var r = e.GetSkillComp()
                ?.Skills_;
            if (r && !(r.Num() <= 0) && this.dZr) {
                const t = 220003;
                if (!this.dZr.IsSkillInCd(t)) {
                    r = r.Get(0);
                    if (!(0 < r.GetSkillCoolDownRemain())) {
                        e.TryActiveSKill(0);
                        e = r.GetSkillCoolDownMax();
                        if (this.dZr.ModifyCdInfo(t, e), this.dZr.StartCd(t, 13), this.cBe) {
                            r = ModelManager_1.ModelManager.SurvivorsRogueModel.GainData.GetRoleGainData()
                                ?.GetCurrentEvolveId();
                            if (r) {
                                const t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
                                    .GetSurvivorsRoleEvolve(r)
                                    ?.SkillId;
                                t && this.cBe.BeginSkillAsync(t)
                            }
                        }
                    }
                }
            }
        }
    }
    dFd() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate;
        this.XUd(e, IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.jUd), this.XUd(e, IQuest_1
            .ESurvivorsRougeSystemVarType.ConsecutiveKillCount, this.HUd)
    }
    XUd(e, r, t) {
        e.AddTreeVarUpdateDelegate(r, t);
        e = e.GetBehaviorTreeVar(r);
        e && t(void 0, e)
    }
    mFd() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.BehaviorDelegate;
        e.RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.Gold, this.jUd), e
            .RemoveTreeVarUpdateDelegate(IQuest_1.ESurvivorsRougeSystemVarType.ConsecutiveKillCount, this.HUd)
    }
    cFd(t) {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.CurComboConfig;
        if (e) {
            let r = 0;
            var o = e.ComboNum;
            for (let e = 0; e <= o.length; e++)
                if (t < o[e]) {
                    r = e;
                    break
                } var i = this.GetModel(),
                s = i.KillComboStage;
            if (s !== r) {
                if (0 < s) {
                    var n = e.PlayerBuffIds[s - 1],
                        a = (n && i.KscPlayerEntity && ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.ModifyBuffAsync(i.KscPlayerEntity.EntityId_, !1, n), e
                            .WeaponBuffIds[s - 1]);
                    if (a)
                        for (const u of i.WeaponKscEntities) ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.ModifyBuffAsync(u.EntityId_, !1, a)
                }
                if (0 < r) {
                    var n = e.PlayerBuffIds[r - 1],
                        l = (n && i.KscPlayerEntity && ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.ModifyBuffAsync(i.KscPlayerEntity.EntityId_, !0, n), e
                            .WeaponBuffIds[r - 1]);
                    if (l)
                        for (const _ of i.WeaponKscEntities) ControllerHolder_1.ControllerHolder
                            .KuroSimpleCombatController.ModifyBuffAsync(_.EntityId_, !0, l)
                }
                i.KillComboStage = r
            }
        } else KscLog_1.KscLog.Error("Common", 17, KscEnv_1.KscEnv.KscWorld, "幸存者获取连杀配置失败")
    }
    OnHandlePlayerHeadHpInfo(e, r) {
        super.OnHandlePlayerHeadHpInfo(e, r), this.xem.OnPlayerHpChange(e)
    }
    GmPrintInfo() {
        var e = this.GetModel(),
            r = ["[ksc]幸存者玩法"];
        r.push(`玩家 EntityId:${e.KscPlayerEntityId}, 服务端Id:` + e.KscPlayerCreatureDataId);
        for (const s of e.WeaponKscEntities) {
            var t = s.EntityId_;
            r.push(`武器 EntityId:${t}, 服务端Id:` + e.GetEntityCreatureId(t))
        }
        r.push("-------------------");
        var o, i = r.join("\n");
        UE.KuroStaticLibrary.IsEditor(GlobalData_1.GlobalData.World) && (o = GlobalData_1.GlobalData.World
            .GetWorld()) && UE.KismetSystemLibrary.PrintString(o, i, !0, !1, new UE.LinearColor(0, .66, 1,
            1), 10)
    }
}
exports.SurvivorsRogueSubController = SurvivorsRogueSubController;
//# sourceMappingURL=SurvivorsRogueSubController.js.map
