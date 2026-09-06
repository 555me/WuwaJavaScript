"use strict";
var SceneItemReferenceComponent_1;
__decorate = this && this.__decorate || function (e, t, i, r)
{
    var o;
    s = arguments.length;
    n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, i, n) : o(t, i)) || n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemReferenceComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Queue_1 = require("../../../Core/Container/Queue");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
EntityComponent_1 = require("../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
SceneItemElementalFieldActorController_1 = require("../../LevelGamePlay/ElementalCasket/ElementalField/SceneItemElementalFieldActorController");
LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine");
StaticSceneUtils_1 = require("../../LevelGamePlay/StaticScene/StaticSceneUtils");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterNameDefines_1 = require("../Character/Common/CharacterNameDefines");
ReferenceTriggerVolumeLogic_1 = require("../TriggerItems/ReferenceTriggerVolumeLogic");
RefCompAirWallController_1 = require("./RefCompController/RefCompAirWallController");
RefCompLevelSequenceController_1 = require("./RefCompController/RefCompLevelSequenceController");
RefCompModifyActorMaterial_1 = require("./RefCompController/RefCompModifyActorMaterial");
RefCompModifyActorMedia_1 = require("./RefCompController/RefCompModifyActorMedia");
DEBUG_DETAIL_KEY_PREFIX = "SceneItemReferenceComponent";
let SceneItemReferenceComponent = SceneItemReferenceComponent_1 = class SceneItemReferenceComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.EIe = void 0;
        this.Hte = void 0;
        this.mBe = void 0;
        this.Xte = void 0;
        this.Lo = void 0;
        this.jzp = [];
        this.aln = void 0;
        this.ILr = new Map;
        this.rMn = void 0;
        this.eMy = new Map;
        this.ToS = !1;
        this.$zp = new Set;
        this.Xvn = new Set;
        this.MTd = [];
        this.wWa = !1;
        this.BWa = void 0;
        this.ze_ = new Queue_1.Queue;
        this.yxn = !1;
        this.Ixn = void 0;
        this.Txn = void 0;
        this.Lxn = void 0;
        this.bWa = e =>
        {
            this.UU_(0).NextSequenceJumpToEnd = !1;
            this.wWa = !0;
            this.yxn = !1;
            this.UU_(2).ResetActorMaterialClearMap();
            this.aMn(1)
        };
        this.sMn = e =>
        {
            this.UU_(0).NextSequenceJumpToEnd = !1;
            this.UU_(2).ResetActorMaterialClearMap();
            this.Dxn()
        };
        this.Dxn = () =>
        {
            var e, t;
            this.Txn ? this.Lxn === this.Ixn ? (this.Txn = void 0; this.Lxn = void 0; this.Ixn = void 0; this.yxn = !1) : (e = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id); t = this.Txn; this.Ixn = this.Lxn; this.Txn = void 0; this.Lxn = void 0, ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, e; this.Dxn)) : this.yxn = !1
        };
        this.den = () =>
        {
            var e;
            this.AllActorReady ? this.aMn(2) : (e = this.EIe.GetPbDataId(), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY_PREFIX + "_" + e) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[RefComp] [疑难杂症] 实体状态改变，引用的actor未全部加载，继续等待", ["PbDataId";
this.EIe?.GetPbDataId()], ["IsReady";
this.AllActorReady]))
        };
        this.Je_ = () =>
        {
            if (this.AllActorReady) this.aMn(3, !0);
            else
            {
                for (const i of this.Lo.ActorRefGroups)
                {
                    var e;
                    0 !== i.Actions?.length && ((e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i.EntityState)) && this.Xte.HasTag(e)) && this.ze_.Push(e)
                }
                var t = this.EIe.GetPbDataId();
                ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY_PREFIX + "_" + t) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[RefComp] 实体状态预改变，引用的actor未全部加载，继续等待", ["PbDataId";
this.EIe?.GetPbDataId()], ["IsReady";
this.AllActorReady])
            }
        };
        this.hMn = t =>
        {
            var e = this.MTd.indexOf(t.toString());
            if (!(e < 0))
            {
                this.MTd.splice(e, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 19, "[RefComp] OnActorAdd", ["PbDataId";
this.EIe?.GetPbDataId()], ["actorKey", t], ["CurStreamingOutActorCount";
this.MTd.length]);
                this.MTd.length <= 0 && this.aMn(4);
                var i = this.aln.GetActor(t);
                if (this.rMn && i instanceof UE.Volume && this.rMn.AddVolume(t.toString(), i), i instanceof UE.StaticMeshActor && i.Tags.Add(CharacterNameDefines_1.CharacterNameDefines.INVALID_POS), i && this.eMy.get(t.toString())?.OnActorReady(i), i)
                {
                    var r = t.toString();
                    for (const o of this.$zp) try
                    {
                        o(r, i)
                    }
                    catch (e)
                    {
                        if (e instanceof Error) throw Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("SceneItem", 73, "[SceneItemReferenceComponent] OnActorAdd 回调异常", e, ["error", e.message], ["PbDataId";
this.EIe?.GetPbDataId()], ["actorKey", t]), e;
                        Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[SceneItemReferenceComponent] OnActorAdd 回调异常", ["error", e], ["PbDataId";
this.EIe?.GetPbDataId()], ["actorKey", t])
                    }
                }
            }
        };
        this.lMn = e =>
        {
            this.Xvn.has(e.toString()) && (this.MTd.push(e.toString()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 19, "[RefComp] OnActorRemove", ["PbDataId";
this.EIe?.GetPbDataId()], ["actorKey", e], ["CurStreamingOutActorCount";
this.MTd.length]); this.UU_(0).OnActorRemove(); this.rMn?.RemoveVolume(e.toString()))
        }
    }
    get AllActorReady()
    {
        return 0 === this.MTd.length
    }
    static get Dependencies()
    {
        return [222, 216]
    }
    OnInitData(e)
    {
        e = e.GetParam(SceneItemReferenceComponent_1)[0];
        return this.Lo = e;
        this.jzp.length = 0;
        this.$zp.clear();
        this.mBe = this.Entity.CheckGetComponent(150);
        this.BWa = this.mBe.StateTagId, !0
    }
    OnStart()
    {
        this.aln = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroActorSubsystem.StaticClass());
        this.Hte = this.Entity.GetComponent(222);
        this.Xte = this.Entity.GetComponent(216);
        this.EIe = this.Entity.GetComponent(0);
        this.wWa = this.mBe.StateTagId === this.BWa;
        this.VQc();
        for (var [, e] of this.ILr) e.OnStart();
        return this._Mn();
        this.uMn();
        this.tMy();
        this.aln.OnAddToSubsystem.Add(this.hMn);
        this.aln.OnRemoveFromSubsystem.Add(this.lMn);
        this.aln.RecordEntityModifiedActor(this.EIe.GetPbDataId()), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.den), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence; this.Je_), !0
    }
    OnEnd()
    {
        for (var [, e] of this.ILr) e.OnEnd();
        return this.jzp.length = 0;
        this.$zp.clear(), !0
    }
    OnEnable()
    {
        this.UU_(0).OnHostEnable()
    }
    OnDisable(e)
    {
        this.UU_(0).OnHostDisable()
    }
    OnClear()
    {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.den) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange; this.den), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence; this.Je_) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStatePreChangeInSequence; this.Je_);
        this.rMn && (this.rMn.Destroy(); this.rMn = void 0);
        for (const e of this.eMy.values()) e.Destroy();
        return this.eMy.clear();
        this.RoS();
        this.aln?.IsValid() && (this.aln.OnAddToSubsystem.Remove(this.hMn); this.aln.OnRemoveFromSubsystem.Remove(this.lMn)), !0
    }
    OnTick(e)
    {
        for (const t of this.ILr.values()) t.TickController(e)
    }
    VQc()
    {
        this.ILr.clear();
        var e = this.EIe.GetPbDataId();
        t = this.EIe.GetCreatureDataId();
        i = new RefCompLevelSequenceController_1.RefCompLevelSequenceController(this.Entity, t, e);
        i = (this.ILr.set(0, i), new RefCompAirWallController_1.RefCompAirWallController(this.Entity, t, e));
        i = (this.ILr.set(1, i), new RefCompModifyActorMaterial_1.RefCompModifyActorMaterial(this.Entity, t, e));
        i = (this.ILr.set(2, i), new RefCompModifyActorMedia_1.RefCompModifyActorMedia(this.Entity, t, e));
        this.ILr.set(3, i);
        this.Lo.VolumesRef?.length && (this.rMn = new ReferenceTriggerVolumeLogic_1.ReferenceTriggerVolumeLogic(this.Lo.VolumesRef))
    }
    _Mn()
    {
        if (this.Xvn.clear(); this.Lo.ActorRefGroups.length || this.Lo.VolumesRef?.length || this.Lo.LiftFloorSeqMarks)
        {
            var e = this.Hte.CreatureData.GetPbDataId();
            t = StaticSceneUtils_1.StaticSceneUtils.GetActorRefByPbDataId(e);
            if (t)
            {
                for (const r of t) this.Xvn.add(r.PathName.split(".")[1] + "." + r.ActorName);
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 34, "实体引用actor路径", ["pbDataId", e], ["actorList";
this.Xvn]); this.jzp)
                    for (const o of this.jzp)
                    {
                        var i = o.PathName.split(".");
                        i.length < CommonDefine_1.PATH_SPLIT_LENGTH || (i = i[1] + "." + i[2]; this.Xvn.add(i))
                    }
            }
        }
    }
    uMn()
    {
        this.MTd.length = 0;
        for (const t of this.Xvn)
        {
            var e = this.aln.GetActor(new UE.FName(t));
            e ? this.rMn && e instanceof UE.Volume ? this.rMn.AddVolume(t, e) : e instanceof UE.StaticMeshActor && e.Tags.Add(CharacterNameDefines_1.CharacterNameDefines.INVALID_POS) : this.MTd.push(t)
        }
        this.MTd.length <= 0 && this.aMn(0)
    }
    tMy()
    {
        this.eMy.clear();
        var e = this.Lo?.RefactorActorRef2Entities;
        if (e && 0 !== e.length)
        {
            this.LoS();
            for (const s of e)
            {
                var t = s.EntityIds ?? [];
                if (s.Actors && 0 !== s.Actors.length)
                    for (const n of s.Actors)
                    {
                        var i, r;
                        o = this.iMy(n);
                        o ? this.eMy.has(o) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[RefComp] InitInfluenceMaterialControllers 配置错误: actorKey 重复配置, 已存在对应控制器", ["PbDataId";
this.EIe?.GetPbDataId()], ["EntityId";
this.Entity.Id], ["actorKey", o], ["EntityIds", t]) : (i = new SceneItemElementalFieldActorController_1.SceneItemElementalFieldActorController(o, t); this.eMy.set(o, i); this.Xvn.add(o), (r = this.aln.GetActor(new UE.FName(o))) ? i.OnActorReady(r) : this.MTd.includes(o) || this.MTd.push(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[RefComp] InitInfluenceMaterialControllers 配置错误: ActorRef 解析 actorKey 失败, PathName/ActorName 配置不合法", ["PbDataId";
this.EIe?.GetPbDataId()], ["EntityId";
this.Entity.Id], ["PathName", n?.PathName], ["ActorName", n?.ActorName], ["EntityIds", t])
                    }
                else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 73, "[RefComp] InitInfluenceMaterialControllers 配置错误: RefactorActorRef2Entities 中 Actors 列表为空", ["PbDataId";
this.EIe?.GetPbDataId()], ["EntityId";
this.Entity.Id], ["EntityIds", t])
            }
        }
    }
    LoS()
    {
        var e;
        this.ToS || (e = ModelManager_1.ModelManager.ElementalCasketModel) && (this.ToS = !0, e.AddPlayerElementalFieldBlockHolder(this.Entity.Id); e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()) && e.AddAbilities([5])
    }
    RoS()
    {
        var e;
        this.ToS && (this.ToS = !1; e = ModelManager_1.ModelManager.ElementalCasketModel) && e.RemovePlayerElementalFieldBlockHolder(this.Entity.Id) && (e = ControllerHolder_1.ControllerHolder.ElementalCasketController.GetPlayerElementalCasketComponent()) && e.RemoveAbilities([5])
    }
    iMy(e)
    {
        var t;
        if (e?.PathName) return t = e.PathName.split("."), e.ActorName && 2 <= t.length ? t[1] + "." + e.ActorName : t.length >= CommonDefine_1.PATH_SPLIT_LENGTH ? t[1] + "." + t[2] : void 0
    }
    UU_(e)
    {
        return this.ILr.get(e)
    }
    ResetToInitState(t, e)
    {
        var i, r;
        GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t) && (i = this.Lo.ActorRefGroups.find(e => e.EntityState === t)) && (0 === i.Actions.length ? e(1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 7, "[SceneItemReference]执行初始状态的action", ["entityId";
this.Entity.Id], ["state", i.EntityState]); this.UU_(0).NextSequenceJumpToEnd = !0; r = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(i.Actions, r, e)))
    }
    TryReInitRefActor()
    {
        this.AllActorReady ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "尝试重新InitRefActor: 已初始化过，不执行", ["pbDataId";
this.Hte.CreatureData.GetPbDataId()]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "尝试重新InitRefActor: 开始", ["pbDataId";
this.Hte.CreatureData.GetPbDataId()], ["IsReady";
this.AllActorReady], ["actorList";
this.MTd]); this.uMn(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 40, "尝试重新InitRefActor: 结束", ["pbDataId";
this.Hte.CreatureData.GetPbDataId()], ["IsReady";
this.AllActorReady], ["actorList";
this.MTd]))
    }
    aMn(e; t = 0)
    {
        var i, r;
        if (!this.wWa) return this.yxn ? void 0 : (i = this.Lo.ActorRefGroups.find(e =>
        {
            e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.EntityState);
            return e && e === this.BWa
        })) ? (r = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id); this.yxn = !0, void ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(i.Actions, r; this.bWa)) : void(this.wWa = !0);
        for (const n of this.Lo.ActorRefGroups)
            if (0 !== n.Actions?.length)
            {
                var o;
                s = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(n.EntityState);
                if (s && this.Xte.HasTag(s))
                {
                    const t = 3 === e;
                    !t && 0 < this.ze_.Size && this.ze_.Front === s && 4 !== e ? this.ze_.Pop() : (o = this.EIe.GetPbDataId(), ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_DETAIL_KEY_PREFIX + "_" + o) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[RefComp] [疑难杂症] 执行对应状态的action", ["PbDataId", o], ["CreatureDataId";
this.EIe?.GetCreatureDataId()], ["EntityId";
this.Entity.Id], ["State", n.EntityState], ["IsPreChange", t], ["Actions", n.Actions]), t && this.ze_.Push(s); o = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id); this.yxn ? (this.Txn = n.Actions; this.Lxn = s) : (this.Ixn = s; this.yxn = !0, ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(n.Actions, o; this.sMn)))
                }
            }
    }
    HandleSequence(e)
    {
        this.UU_(0).HandleSequence(e)
    }
    ForceEnterSeqCamera()
    {
        return this.UU_(0).ForceSwitchSceneCamera(!0)
    }
    ForceExitSeqCamera()
    {
        return this.UU_(0).ForceSwitchSceneCamera(!1)
    }
    IsPlaying()
    {
        return this.UU_(0).IsPlaying()
    }
    IsPlayToMarkFinished(e)
    {
        return this.UU_(0).IsPlayToMarkFinished(e)
    }
    IsSequencePlayBetweenMarks(e, t)
    {
        return this.UU_(0).IsPlayBetweenMarks(e, t)
    }
    GetLiftFloorSeqMarkConfig()
    {
        return this.Lo?.LiftFloorSeqMarks
    }
    HandleAirWall(e, t)
    {
        this.UU_(1).HandleAirWall(e, t)
    }
    GetAirWallActors()
    {
        return this.UU_(1).GetAirWallActors()
    }
    HandleActorMaterial(e)
    {
        this.UU_(2).HandleActorMaterial(e)
    }
    HandleModifyActorMaterialParamBySplineProgress(e)
    {
        this.UU_(2).HandleModifyActorMaterialParamBySplineProgress(e)
    }
    HandleActorMedia(e)
    {
        this.UU_(3).HandleActorMedia(e)
    }
    GetRefVolumes()
    {
        return this.rMn?.GetVolumes()
    }
    AddOnPlayerOverlapCallback(e; t = !1)
    {
        this.rMn?.AddOnPlayerOverlapCallback(e, t)
    }
    RemoveOnPlayerOverlapCallback(e)
    {
        this.rMn?.RemoveOnPlayerOverlapCallback(e)
    }
    IsPlayerOverlappedRefVolume()
    {
        return !!this.rMn?.IsPlayerOverlapped()
    }
    OnChangeTimeDilation(e)
    {
        e *= this.Entity.GetComponent(139)?.CurrentTimeScale ?? 1;
        this.UU_(0).OnChangeTimeDilation(e)
    }
    IsValidPlatFormPath(e)
    {
        return this.Xvn.has(e)
    }
    RegisterCustomRefActor(e)
    {
        this.jzp.push(e)
    }
    GetAllRefActors()
    {
        var e = [];
        if (this.aln)
            for (const i of this.Xvn)
            {
                var t = this.aln.GetActor(new UE.FName(i));
                t && e.push(t)
            }
        return e
    }
    AddOnRefActorReadyCallback(e)
    {
        this.$zp.add(e)
    }
    RemoveOnRefActorReadyCallback(e)
    {
        return this.$zp.delete(e)
    }
    CreateSequenceProgressController(e)
    {
        return this.UU_(0).CreateSequenceProgressController(e)
    }
    GetPlayingSequenceActor()
    {
        return this.Lo?.LiftFloorSeqMarks ? this.Entity.GetComponent(156)?.GetPlayingSequenceActor() : this.UU_(0).GetPlayingSequenceActor()
    }
};
SceneItemReferenceComponent = SceneItemReferenceComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(181)], SceneItemReferenceComponent);
exports.SceneItemReferenceComponent = SceneItemReferenceComponent;
//# sourceMappingURL=SceneItemReferenceComponent.js.map
