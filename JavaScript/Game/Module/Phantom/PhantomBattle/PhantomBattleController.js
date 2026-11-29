"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomBattleController = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Net_1 = require("../../../../Core/Net/Net");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
CalabashDefine_1 = require("../../Calabash/CalabashDefine");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
HandBookController_1 = require("../../HandBook/HandBookController");
InventoryController_1 = require("../../Inventory/InventoryController");
ItemRewardController_1 = require("../../ItemReward/ItemRewardController");
RewardItemData_1 = require("../../ItemReward/RewardData/RewardItemData");
RoleController_1 = require("../../RoleUi/RoleController");
PhantomUtil_1 = require("../PhantomUtil");
class PhantomBattleController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddPhantomItem, PhantomBattleController.WVi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnResponsePhantomItem, PhantomBattleController.KVi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRemovePhantomItem, PhantomBattleController.Ndi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEquipPhantomItem, PhantomBattleController.QVi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, PhantomBattleController.JDe)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddPhantomItem, PhantomBattleController.WVi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnResponsePhantomItem, PhantomBattleController.KVi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemovePhantomItem, PhantomBattleController.Ndi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEquipPhantomItem, PhantomBattleController.QVi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, PhantomBattleController.JDe)
    }
    static GetPhantomItemDataByUniqueId(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(27692; this.XVi), Net_1.Net.Register(18567; this.$Vi), Net_1.Net.Register(18580; this.YVi), Net_1.Net.Register(29069; this.JVi), Net_1.Net.Register(26148; this.zVi), Net_1.Net.Register(26569; this.ZVi)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(27692), Net_1.Net.UnRegister(18567), Net_1.Net.UnRegister(18580), Net_1.Net.UnRegister(29069), Net_1.Net.UnRegister(26148), Net_1.Net.UnRegister(26569)
    }
    static SendPhantomLevelUpRequest(r, e, t)
    {
        var o = new Protocol_1.Aki.Protocol.Cls;
        o.w5n = r;
        o.tHn = e;
        o.wxu = t;
        const n = ModelManager_1.ModelManager.PhantomBattleModel.CreatePhantomLevelCacheData(r);
        Net_1.Net.Call(23167, Protocol_1.Aki.Protocol.Cls.create(o); e =>
        {
            var t = ModelManager_1.ModelManager.PhantomBattleModel;
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "9903_返回请求幻象升级!!!!"), e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrPhantomPkgFull ? void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(e.Q4n, []) : void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21902);
            e.FeS && InventoryController_1.InventoryController.ApplyPhantomStackSplitAndMerge([e.FeS], void 0, "LevelUp"), t.ResetLevelUpItemData();
            var o = PhantomBattleController.GetPhantomItemDataByUniqueId(e.xPs.b9n);
            o ? (o.SetData(e.xPs), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "幻象升级返回", ["升级幻象", e.xPs.b9n], ["升级等级", e.xPs.$ws]), t.PhantomLevelUpReceiveItem(e._vs), t.CachePhantomLevelUpData(n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomLevelUp), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomLevelUpWithId, r)) : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 28, "幻象升级返回，获取phantomBattleData异常")
        })
    }
    static TryShowReceiveItem()
    {
        var e = ModelManager_1.ModelManager.PhantomBattleModel.GetTempSaveItemList();
        if (0 < e.length)
        {
            var t = [];
            for (const n of e)
            {
                var o = n[0];
                r = n[1];
                r = new RewardItemData_1.RewardItemData(o.ItemId, r, o.IncId);
                t.push(r)
            }
            ItemRewardController_1.ItemRewardController.OpenCommonRewardView(1008, t), ModelManager_1.ModelManager.PhantomBattleModel.ClearTempSaveItemList()
        }
    }
    static SendPhantomPutOnRequest(e, t, r; n = -1; a = !1)
    {
        if (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(229).HasTag(-1720844833)) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError);
        else if (PhantomUtil_1.PhantomUtil.IsInVisionSkill()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError);
        else
        {
            var o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem.GetConfigId;
            l = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomEquipOnRoleId(e);
            _ = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(e);
            i = ModelManager_1.ModelManager.PhantomBattleModel.GetRoleIndexPhantomId(t, r);
            s = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomEquipOnRoleId(i);
            i = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(i);
            if (o === l && 0 < l && _ || o === s && 0 < s && i)
            {
                let e = !1;
                l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Id;
                _ = EntitySystem_1.EntitySystem.Get(l);
                o = PhantomUtil_1.PhantomUtil.GetSummonedEntity(_, Number(Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision));
                if (e = o && o.Entity.Active ? !0 : e) return ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"), void EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError)
            }
            RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips(!0) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "9907_主动角色幻象装备信息"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 发送装配请求", ["incId", e], ["roleId", t], ["pos", r]), (s = new Protocol_1.Aki.Protocol.vls).w5n = e; s.Q6n = t; s.l8n = r, Net_1.Net.Call(17720, Protocol_1.Aki.Protocol.vls.create(s); e =>
            {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "9908_返回角色幻象装备信息!!!!"); e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                {
                    var t = e.UBs;
                    if (t)
                    {
                        InventoryController_1.InventoryController.ApplyPhantomStackSplitAndMerge(e.NeS, e.VeS, "Equip");
                        for (const o of t) ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentData(o), ModelManager_1.ModelManager.PhantomBattleModel.UpdateFetterList(o.Q6n);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquip), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipWithSourceAndTargetPos, n, r, a)
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 28, "角色幻象装备数据异常")
                }
                else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26875), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError)
            }))
        }
    }
    static SendPhantomAutoPutRequest(t, o, r)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "10014_角色幻象一键装配请求!!!!"), ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(229).HasTag(-1720844833)) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling");
        else if (PhantomUtil_1.PhantomUtil.IsInVisionSkill()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling");
        else
        {
            let e = !1;
            var n = EntitySystem_1.EntitySystem.Get(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Id);
            n = PhantomUtil_1.PhantomUtil.GetSummonedEntity(n, Number(Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision));
            (e = n && n.Entity.Active ? !0 : e) ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"): RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips(!0) || ((n = new Protocol_1.Aki.Protocol.Lls).Q6n = t; n.eHn = o, Net_1.Net.Call(20634, Protocol_1.Aki.Protocol.Lls.create(n); e =>
            {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "10014_角色幻象一键装配返回!!!!"); e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
                {
                    var t = e.UBs;
                    if (t)
                    {
                        InventoryController_1.InventoryController.ApplyPhantomStackSplitAndMerge(e.NeS, e.VeS, "EquipAll");
                        for (const o of t) ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentData(o), ModelManager_1.ModelManager.PhantomBattleModel.UpdateFetterList(o.Q6n);
                        r?.(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquip), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipWithSourceAndTargetPos, 0, 0, !1)
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 28, "角色幻象装备数据异常!!!!")
                }
                else ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29056)
            }))
        }
    }
    static ApplyRecommendEquip(e, t, o)
    {
        var r;
        ModelManager_1.ModelManager.PhantomBattleModel.GetRoleIfEquipVision(e) ? ((r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(96)).FunctionMap.set(2, () =>
        {
            PhantomBattleController.SendPhantomAutoPutRequest(e, t, o)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)) : PhantomBattleController.SendPhantomAutoPutRequest(e, t, o)
    }
    static async RequestPhantomIdentify(e, t)
    {
        var o;
        RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips() ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError) : ((o = new Protocol_1.Aki.Protocol.Pls).b9n = e; o.m9n = t; t = this.GetPhantomItemDataByUniqueId(e).GetPhantomSubProp(), (o = await Net_1.Net.CallAsync(23345, o)).Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 20256) : (PhantomBattleController.GetPhantomItemDataByUniqueId(o.xPs.b9n).SetData(o.xPs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionIdentify), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionIdentifyWithId, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionIdentifyDoAnimation, e, t)))
    }
    static PhantomSkinChangeRequest(t, o, r)
    {
        if (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(229).HasTag(-1720844833)) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError);
        else if (PhantomUtil_1.PhantomUtil.IsInVisionSkill()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquipError);
        else
        {
            let e = !1;
            var n = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Id;
            n = EntitySystem_1.EntitySystem.Get(n);
            n = PhantomUtil_1.PhantomUtil.GetSummonedEntity(n, Number(Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision));
            (e = n && n.Entity.Active ? !0 : e) ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("VisionSkilling"): RoleController_1.RoleController.CheckCharacterInBattleTagAndShowTips() || ((n = new Protocol_1.Aki.Protocol.bls).b9n = t; n.Z7n = o; n.iHn = r, Net_1.Net.Call(19644, n; e =>
            {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16421) : ((e = PhantomBattleController.GetPhantomItemDataByUniqueId(t)).SetSkinId(o), r && ModelManager_1.ModelManager.PhantomBattleModel.SetDefaultSkin(e.GetConfig().MonsterId, o), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("PhantomSkinUse"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionSkinEquip))
            }))
        }
    }
    static RequestForTraceMonster(t)
    {
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
        else
        {
            var o = ModelManager_1.ModelManager.AdventureGuideModel.GetAllDetectMonsters().get(t);
            let e = ControllerHolder_1.ControllerHolder.AdventureGuideController.GetValidMonsterEntityIdsOfDetectConf(o.Conf);
            if (!e.length)
            {
                o = o.Conf.EntityConfigId;
                if (!o) return void ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NoMonster");
                e = [o]
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("AdventureGuide", 28, "手动探测怪物", ["探测Id", t]), ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_NormalMonster, e, t)
        }
    }
    static async OpenPhantomBattleFetterView(e, t; o = !0, r)
    {
        await HandBookController_1.HandBookController.SendIllustratedInfoRequestAsync([1]), UiManager_1.UiManager.OpenView("PhantomBattleFettersView", [e, t, o, r])
    }
    static e6i()
    {
        var e;
        UiManager_1.UiManager.IsViewShow("CalabashUnlockItemView") || !UiManager_1.UiManager.IsViewShow("BattleView") || ModelManager_1.ModelManager.SundryModel.IsBlockTips || (e = ModelManager_1.ModelManager.PhantomBattleModel.QualityUnlockTipsList.shift()) && UiManager_1.UiManager.OpenView("CalabashUnlockItemView", e)
    }
    static t6i()
    {
        UiManager_1.UiManager.IsViewShow("CalabashUnlockItemView") || !UiManager_1.UiManager.IsViewShow("BattleView") || ModelManager_1.ModelManager.SundryModel.IsBlockTips || UiManager_1.UiManager.OpenView("CalabashUnlockItemView", ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList.shift())
    }
    static CheckIsEquip(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsEquip(e)
    }
    static CheckIsEquipByMonsterId(e, t)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckMonsterIsEquipOnRole(t, e)
    }
    static CheckIsMain(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(e)
    }
    static CheckIsSub(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsSub(e)
    }
    static CheckFetterActivate(e, t)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckFetterActiveState(t, e)
    }
    static CheckPhantomIsUnlock(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomIsUnlock(e)
    }
    static GetEquipRole(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomEquipOnRoleId(e)
    }
    static SetMeshShow(o, r, e; t = !0)
    {
        var n = e.Model;
        const a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomInstanceByItemId(o);
        var l = a.PhantomItem.MeshId;
        _ = n.CheckGetComponent(0);
        if (_?.ModelConfigId === l) 2 === _.GetModelLoadState() && r?.();
        else if (ConfigManager_1.ConfigManager.SkeletalObserverConfig.GetMeshConfig(l))
        {
            const i = n.CheckGetComponent(1);
            s = n.CheckGetComponent(10);
            M = (s.StopAnimation(), t && this.SetMeshTransform(e), n.CheckGetComponent(2));
            s.SetAnimationMode(1);
            _ = ModelManager_1.ModelManager.PhantomBattleModel.GetStandAnim(o);
            ResourceSystem_1.ResourceSystem.LoadAsync(_, UE.AnimationAsset; t =>
            {
                t && M.LoadModelByModelId(a.PhantomItem.MeshId, !0, () =>
                {
                    var e = t;
                    s.PlayAnimation(e, !0), (e = ModelManager_1.ModelManager.PhantomBattleModel.GetMeshTransform(o)) && i.SetAllMeshComponentRelativeTransform(e, !1, void 0, !1), r?.()
                }, void 0)
            }, 100, "Ui.PhantomUi")
        }
    }
    static SetMeshTransform(e)
    {
        e.Model.CheckGetComponent(1).SetTransformByTag("MonsterCase")
    }
    static GetEquipState(e, t, o)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetRolePhantomEquipState(e, t, o)
    }
    static GetEquipByIndex(e, t)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetRoleIndexPhantomId(e, t)
    }
    static GetLevelUpItemList(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomLevelUpItemSortList(e)
    }
    static GetLevelUpNeedCost(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetLevelUpNeedCost(e)
    }
    static GetMaxLevel(e)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomMaxLevel(e)
    }
    static CheckPhantomLevelSatisfied(e, t)
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckIfHasPhantomSatisfiedLevelCondition(e, t)
    }
    static CheckHasPhantomMaxLevel()
    {
        return ModelManager_1.ModelManager.PhantomBattleModel.CheckIfHasPhantomLevelMax()
    }
    static async GetProgressCurveValue(e, t, o)
    {
        e = (await ModelManager_1.ModelManager.PhantomBattleModel.GetDragCurve()).GetFloatValue(e);
        return t * (1 - e) + o * e
    }
    static RecordVisionLevelUpSettingRedDot()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionLevelUpSettingRedDot, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionLevelUpIdentifyRedDot, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshVisionLevelUpSettingRedPoint)
    }
    static async RequestPhBaPlanUsePlan()
    {
        var e = new Protocol_1.Aki.Protocol.wzg;
        e = await Net_1.Net.CallAsync(16643, e);
        if (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 23994), !1;
        ModelManager_1.ModelManager.PhantomBattleModel.SetSelfPhantomConfigCode(e.$zg);
        var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
        return t.PhantomSelfConfigNeedUpdate = !e.ltC;
        t.DownFiveStarSwitch = e.htC, ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomConfigData(e.Wzg ?? new Protocol_1.Aki.Protocol.eZg), !0
    }
    static async RequestPhBaPlanSaveUsePlan(e, t)
    {
        var o = new Protocol_1.Aki.Protocol.Azg;
        r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
        let n = void 0;
        if (!(n = e ? new Protocol_1.Aki.Protocol.eZg : r.GetCacheStateProto()))
        {
            let e = !0;
            if (0 < t.size && (e = await this.RequestPhBaPlanSetPlanStatus(Array.from(t), !0)))
                for (const M of t) r.UpdateFetterUsing(M, !0);
            return e
        }
        var a, l;
        _ = new Set;
        for (const m of n.jzg) _.add(m.Vzg), t.has(m.Vzg) ? m.Sps = !0 : m.Sps = r.GetFetterConfigIsOpen(m.Vzg);
        if (!e)
        {
            for (var [i, s] of r.IsUsingMap) _.has(i) || (_.add(i), (a = new Protocol_1.Aki.Protocol.Zzg).Vzg = i; a.Sps = !!t.has(i) || s, n.jzg.push(a));
            for (const g of t) _.has(g) || (_.add(g), (l = new Protocol_1.Aki.Protocol.Zzg).Vzg = g; l.Sps = !0, n.jzg.push(l))
        }
        o.Wzg = n;
        o = await Net_1.Net.CallAsync(16509, o);
        if (o.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Cvs, 26365), !1;
        ModelManager_1.ModelManager.PhantomBattleModel.SetSelfPhantomConfigCode(o.$zg);
        r.PhantomSelfConfigNeedUpdate = !o.ltC, e ? (r.UpdateFetterMap([]), r.IsUsingMap.clear()) : r.DoCacheDataUpdate(!0);
        for (const d of t) r.UpdateFetterUsing(d, !0);
        return !0
    }
    static async RequestPhBaPlanFindPlan(e)
    {
        var t = new Protocol_1.Aki.Protocol.Uzg;
        e = (t.Kzg = e, await Net_1.Net.CallAsync(26368, t));
        if (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 16851, void 0, !0, !1);
        else if (e.Qzg) return e
    }
    static async RequestPhBaPlanUpdatePlan()
    {
        var e = new Protocol_1.Aki.Protocol.qzg;
        e = await Net_1.Net.CallAsync(18885, e);
        return e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 29331), !1) : !(ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData().PhantomSelfConfigNeedUpdate = !1)
    }
    static async RequestPhBaPlanSetFiveStarSwitch()
    {
        var e = new Protocol_1.Aki.Protocol.stC;
        t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
        o = t.DownFiveStarSwitch;
        r = (e.V2_ = !o, await Net_1.Net.CallAsync(15407, e));
        if (r.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.Cvs, 27157), !1;
        if (t.DownFiveStarSwitch = !o, e.V2_)
        {
            var n = [];
            for (const l of ModelManager_1.ModelManager.InventoryModel.GetPhantomItemDataList())
            {
                var a = l.GetUniqueId();
                a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(a);
                a.GetVisionNoCultivated() && a.GetQuality() !== CalabashDefine_1.VISION_GOLD_QUALITY && n.push(l.GetUniqueId())
            }
            if (0 < n.length)
            {
                r = Protocol_1.Aki.Protocol.Fxu.Proto_Disuse;
                if (!await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(n, r)) return !1
            }
        }
        return !0
    }
    static async RequestPhBaPlanSetPlanStatus(e, t)
    {
        var o = new Protocol_1.Aki.Protocol.Bzg;
        for (const l of e)
        {
            var r = new Protocol_1.Aki.Protocol.SnC;
            r.V2_ = t;
            r._tC = l, o.ynC.push(r)
        }
        var n = await Net_1.Net.CallAsync(24879, o);
        if (n.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(n.Cvs, 27500), !1;
        var a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
        a.PhantomSelfConfigNeedUpdate = !n.ltC;
        for (const _ of e) a.UpdateFetterUsing(_, t);
        return !0
    }
}
exports.PhantomBattleController = PhantomBattleController, (_a = PhantomBattleController).InitData = () =>
{};
PhantomBattleController.KVi = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 38, "新增幻象物品", ["phantomItem", e]), ModelManager_1.ModelManager.PhantomBattleModel.NewPhantomBattleData(e)
};
PhantomBattleController.WVi = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 38, "新增幻象物品", ["phantomItem", e]), ModelManager_1.ModelManager.PhantomBattleModel.NewPhantomBattleData(e)
};
PhantomBattleController.Ndi = e =>
{
    for (const t of e) ModelManager_1.ModelManager.PhantomBattleModel.RemovePhantomBattleData(t)
};
PhantomBattleController.QVi = e =>
{
    for (const t of e.Gws) ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentData(t);
    for (const o of e.Ows) ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentPropData(o);
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquip)
};
PhantomBattleController.ChangeRoleEvent = e =>
{
    ModelManager_1.ModelManager.PhantomBattleModel.UpdateFetterList(e)
};
PhantomBattleController.YVi = e =>
{
    e.Ows.forEach(e =>
    {
        ModelManager_1.ModelManager.PhantomBattleModel.GetBattleDataById(e.Q6n).Phrase(e)
    }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRolePropUpdate)
};
PhantomBattleController.JVi = e =>
{
    ModelManager_1.ModelManager.PhantomBattleModel.SetMaxCost(e.kws)
};
PhantomBattleController.ZVi = e =>
{
    0 < e.BBs.length ? (ModelManager_1.ModelManager.PhantomBattleModel.CacheNewQualityData(e), TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        _a.e6i()
    }, ConfigManager_1.ConfigManager.CalabashConfig.DelayTime)) : (e.qBs.forEach(e =>
    {
        var t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(e).QualityId;
        ModelManager_1.ModelManager.CalabashModel.AddCalabashUnlockTipsList(e, t)
    }), _a.t6i())
};
PhantomBattleController.zVi = e =>
{
    e = e.bBs;
    ModelManager_1.ModelManager.PhantomBattleModel.ConcatUnlockSkinList(e);
    for (const t of e) ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionSkin, t), ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.VisionSkin), ModelManager_1.ModelManager.PhantomBattleModel.CacheNewSkinData(t);
    TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        _a.e6i()
    }, ConfigManager_1.ConfigManager.CalabashConfig.DelayTime)
};
PhantomBattleController.XVi = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 28, "9906_服务端主动推送所有角色装备的幻象信息!!!!");
    e = e.Gws;
    if (e)
    {
        for (const t of e) ModelManager_1.ModelManager.PhantomBattleModel.UpdateRoleEquipmentData(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomEquip)
    }
    else Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 28, "没有角色装备过幻象!!!!")
}, PhantomBattleController.$Vi = e =>
{
    var t = [];
    for (const o of e.xPs) t.push(o.b9n + ":" + o.Bjn);
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 收到声骸更新通知（编号:数量）", ["updatedList", t.join(",")]), e.xPs.forEach(e =>
    {
        PhantomBattleController.GetPhantomItemDataByUniqueId(e.b9n)?.UpdateData(e), ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(e, "ItemUpdateNotify")
    }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomItemUpdate)
};
PhantomBattleController.JDe = () =>
{
    0 < ModelManager_1.ModelManager.PhantomBattleModel.QualityUnlockTipsList.length && _a.e6i(), 0 < ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList.length && _a.t6i()
};
//# sourceMappingURL=PhantomBattleController.js.map
