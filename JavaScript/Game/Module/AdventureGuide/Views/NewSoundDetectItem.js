"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewSoundDetectItem = exports.NewSoundDetectItemData = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ConditionGroupData_1 = require("../../Activity/ConditionGroupData");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
RoleDevelopItemRoleBadge_1 = require("../../Common/RoleDevelop/RoleDevelopItemRoleBadge");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController");
LordGymController_1 = require("../../LordGym/LordGymController");
LordGymDefine_1 = require("../../LordGym/LordGymDefine");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
NewSoundDetectRewardItem_1 = require("./NewSoundDetectRewardItem");
NewSoundLordItem_1 = require("./NewSoundLordItem");
NewSoundNormalItem_1 = require("./NewSoundNormalItem");
NewSoundNoSoundAreaItem_1 = require("./NewSoundNoSoundAreaItem");
NewSoundTeachItem_1 = require("./NewSoundTeachItem");
NewSoundTowerItem_1 = require("./NewSoundTowerItem");
NewSoundVisionItem_1 = require("./NewSoundVisionItem");
NewSoundWeeklyRogueItem_1 = require("./NewSoundWeeklyRogueItem");
class NewSoundDetectItemData
{
    constructor()
    {
        this.DetectRecordData = void 0;
        this.TracingList = void 0;
        this.NightMareParam = void 0;
        this.JumpToGridId = void 0;
        this.JumpToGridSquenceStartTimeSecond = void 0
    }
}
exports.NewSoundDetectItemData = NewSoundDetectItemData;
class NewSoundDetectItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.T8e = void 0;
        this.Pe = void 0;
        this.ZAt = void 0;
        this.L8e = void 0;
        this.D8e = void 0;
        this.R8e = void 0;
        this.U8e = void 0;
        this.A8e = void 0;
        this.Z4_ = void 0;
        this.DAp = void 0;
        this.xAp = void 0;
        this.oO_ = void 0;
        this.dQp = void 0;
        this.YVe = () =>
        {
            return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
        };
        this.P8e = () =>
        {
            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
            else if (6 === this.Pe.Conf?.Secondary || 62 === this.Pe.Conf?.Secondary)
            {
                const o = this.Pe.Conf.SubDungeonId;
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(94);
                t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Pe.Conf.Name);
                e.SetTextArgs(t), e.FunctionMap.set(2, () =>
                {
                    var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(o).FightFormationId;
                    e = ConfigManager_1.ConfigManager.FormationConfig.GetFightFormationConfig(e)?.AutoRole;
                    if (0 < (e?.length ?? 0))
                    {
                        var t = new Array;
                        for (const i of e) t.push(ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleIdConfigByGroupId(i));
                        e = {
                            Kah: this.Pe.Conf.Id
                        };
                        e = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Vah = e, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(o, t, 0, 0); this.Pe.Conf.Secondary);
                        6 === e || 62 === e ? ModelManager_1.ModelManager.AdventureGuideModel.SetRoleTutorialNew(this.Pe.Conf.Id) : ModelManager_1.ModelManager.AdventureGuideModel.SetAdventureItemNew(this.Pe.Conf.Id)
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 5, "未配置出战人物")
                }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }
            else
            {
                if (29 === this.Pe.Conf.Secondary) return (t = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData) ? (e = {
                    MarkId: t.GetCycleConfig().MapMark,
                    MarkType: 6
                }, void UiManager_1.UiManager.OpenView("WorldMapView", e)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "点击周常肉鸽追踪 活动数据为空"));
                if (61 === this.Pe.Conf?.Secondary)
                {
                    if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_600064_Text");
                    if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_200172_Text");
                    t = this.Pe.Conf.AdditionalId;
                    e = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceConfig(t);
                    e = (ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = t; ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = t, e.LordGymList);
                    e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(e[0]);
                    if (!e) return;
                    if (3 === e.Version) return ModelManager_1.ModelManager.LordGymModel.SkipBossSelectInFlow = !0, void ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1.THIRD_ENTRANCE_ID);
                    if (1 === e.Version) return ModelManager_1.ModelManager.LordGymModel.SkipBossSelectInFlow = !0, void LordGymController_1.LordGymController.OpenLordGymViaGuide(1, t);
                    if (2 === e.Version) return ModelManager_1.ModelManager.LordGymModel.SkipBossSelectInFlow = !0, void LordGymController_1.LordGymController.OpenLordGymViaGuide(2, t);
                    if (4 === e.Version) return ModelManager_1.ModelManager.LordGymModel.SkipBossSelectInFlow = !0, void ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1.THIRD5_ENTRANCE_ID)
                }
                0 === this.Pe.Type ? this.iql() : this.rql()
            }
        };
        this.x8e = e =>
        {
            if (63 !== this.Pe.Conf.Secondary && 64 !== this.Pe.Conf.Secondary)
            {
                var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(this.Pe.Conf.ShowRewardMap, e);
                i = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe);
                o = new Array;
                for (const n of t.keys())
                {
                    var r = [
                    {
                        IncId: 0,
                        ItemId: n
                    }, t.get(n)];
                    o.push(
                    {
                        ItemData: r,
                        HaveFinish: i
                    })
                }
                this.T8e.RefreshByData(o; this.w8e)
            }
        };
        this.w8e = () =>
        {
            this.T8e?.ContentItem && this.T8e?.ScrollToLeft(0)
        };
        this.ru_ = () =>
        {
            var t = [];
            for (const n of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(this.Pe.Conf.LockCon))
            {
                var i;
                o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(n);
                let e = -1;
                o.AccessId && (i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId); e = i.SkipName);
                const r = {
                    ConditionId: n,
                    ConditionTextId: o.Description,
                    IsFinished: !1,
                    AccessId: o.AccessId,
                    AccessType: e
                };
                t.push(r)
            }
            const r = new ConditionGroupData_1.ConditionGroupData(this.Pe.Conf.LockCon, t);
            UiManager_1.UiManager.OpenView("CommonConditionView", r)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIItem], [0, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem]];
        this.BtnBindInfo = [[12;
this.ru_]]
    }
    async OnBeforeStartAsync()
    {
        this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        this.ZAt.SetFunction(this.P8e);
        this.oO_ = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.YVe);
        this.D8e = new NewSoundLordItem_1.NewSoundLordItem;
        this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem;
        this.U8e = new NewSoundTeachItem_1.NewSoundTeachItem;
        this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem;
        this.Z4_ = new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem;
        this.DAp = new NewSoundVisionItem_1.NewSoundVisionItem;
        this.xAp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem;
        this.dQp = new RoleDevelopItemRoleBadge_1.RoleDevelopItemRoleBadge, await Promise.all([this.D8e.CreateByActorAsync(this.GetItem(2).GetOwner());
this.R8e.CreateByActorAsync(this.GetItem(5).GetOwner());
this.U8e.CreateByActorAsync(this.GetItem(4).GetOwner());
this.A8e.CreateByActorAsync(this.GetItem(3).GetOwner());
this.Z4_.CreateByActorAsync(this.GetItem(10).GetOwner());
this.DAp.CreateByActorAsync(this.GetItem(13).GetOwner());
this.xAp.CreateByActorAsync(this.GetItem(14).GetOwner());
this.dQp.CreateByActorAsync(this.GetItem(15).GetOwner())])
    }
    SyncStart()
    {
        this.ZAt = new ButtonItem_1.ButtonItem;
        this.ZAt.CreateThenShowByActor(this.GetItem(1).GetOwner());
        this.ZAt.SetFunction(this.P8e);
        this.oO_ = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.YVe);
        this.D8e = new NewSoundLordItem_1.NewSoundLordItem;
        this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem;
        this.U8e = new NewSoundTeachItem_1.NewSoundTeachItem;
        this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem;
        this.Z4_ = new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem;
        this.DAp = new NewSoundVisionItem_1.NewSoundVisionItem;
        this.xAp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem;
        this.dQp = new RoleDevelopItemRoleBadge_1.RoleDevelopItemRoleBadge;
        this.D8e.CreateByActor(this.GetItem(2).GetOwner());
        this.R8e.CreateByActor(this.GetItem(5).GetOwner());
        this.U8e.CreateByActor(this.GetItem(4).GetOwner());
        this.A8e.CreateByActor(this.GetItem(3).GetOwner());
        this.Z4_.CreateByActor(this.GetItem(10).GetOwner());
        this.DAp.CreateByActor(this.GetItem(13).GetOwner());
        this.xAp.CreateByActor(this.GetItem(14).GetOwner());
        this.dQp.CreateByActor(this.GetItem(15).GetOwner())
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NewSoundAreaRefreshReward; this.x8e)
    }
    nO_(e)
    {
        (e.TracingList?.includes(e.DetectRecordData.Conf.Id) ?? !1) && this.oO_?.PlayLevelSequenceByName("Track")
    }
    TryPlayJumpToGridSquence(e)
    {
        var t, i, o, r;
        e.DetectRecordData.Conf.Id !== e.JumpToGridId ? this.oO_.StopSequenceByKey("Position", !1, !0) : (this.oO_.PlayOrReplaySequenceByName("Position"), (t = (this.RootItem?.GetOwner())?.GetSequencePlayerByKey("Position")?.SequencePlayer) && (e.JumpToGridSquenceStartTimeSecond || (e.JumpToGridSquenceStartTimeSecond = Time_1.Time.SystemNowSeconds); i = Time_1.Time.SystemNowSeconds - e.JumpToGridSquenceStartTimeSecond, (r = (o = t.GetDuration()).Time.FrameNumber.Value + o.Time.SubFrame) < 1 || (r * (o.Rate.Denominator / o.Rate.Numerator) < i ? (this.oO_.StopSequenceByKey("Position", !1, !0); e.JumpToGridId = 0) : t.JumpToSeconds(i))))
    }
    Refresh(e, t, i)
    {
        const o = e.DetectRecordData;
        this.Pe = o;
        this.L8e?.SetUiActive(!1);
        var r = o.Conf.Secondary;
        switch (r)
        {
            case 61:
                this.D8e?.SetUiActive(!0);
                this.L8e = this.D8e;
                break;
            case 28:
            case 5:
                this.A8e?.SetUiActive(!0);
                this.L8e = this.A8e;
                break;
            case 6:
                this.U8e?.SetUiActive(!0);
                this.L8e = this.U8e;
                break;
            case 29:
                this.Z4_?.SetUiActive(!0);
                this.L8e = this.Z4_;
                break;
            case 7:
            case 21:
                this.DAp?.SetUiActive(!0);
                this.L8e = this.DAp;
                break;
            case 22:
                this.xAp?.SetUiActive(!0);
                this.L8e = this.xAp;
                break;
            default:
                this.R8e?.SetUiActive(!0);
                this.L8e = this.R8e
        }
        this.L8e?.Update(e);
        var n = ModelManager_1.ModelManager.RoleDevelopModel;
        s = void 0 !== this.dQp && void 0 !== n && 0 !== n.DevTargetRoleId && n.GetDevelopRoleDeficitDetectionIdSet().has(o.Conf.Id);
        s = (this.dQp?.SetUiActive(s), s && this.dQp.SetRoleHeadIconPath(n.GetDevelopRoleSmallIconPath()), ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(o));
        n = s || !o.IsLock;
        this.GetItem(7).SetUIActive(!1);
        this.ZAt?.SetUiActive(n);
        this.ZAt?.SetLocalTextNew(this.Vwv());
        63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf.Secondary || 61 === this.Pe.Conf.Secondary ? (this.GetItem(6).SetUIActive(!1); this.GetItem(11).SetUIActive(!n)) : (this.GetItem(6).SetUIActive(!n); this.GetItem(11).SetUIActive(!1));
        6 === r || 62 === r ? (n = ModelManager_1.ModelManager.AdventureGuideModel.IsRoleTutorialNew(o.Conf.Id) && !ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe); this.GetItem(9).SetUIActive(n)) : (r = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionNewContentOpen(o); n = !s && r; this.GetItem(9).SetUIActive(n), n && ModelManager_1.ModelManager.AdventureGuideModel.SetAdventureItemNew(o.Conf.Id));
        let a = 0;
        if (0 === o.Type)
        {
            s = o.Conf;
            if (s.SubDungeonId && !ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.SubDungeonId) && 6 === o.Conf.Secondary) return
        }
        else
        {
            r = o.Conf;
            61 === o.Conf.Secondary && (a = r.AdditionalId)
        }
        let h = 0;
        a && (n = ModelManager_1.ModelManager.LordGymModel.GetHasFinishLord(a); h = n + 1);
        h = 0 !== h ? h : ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel;
        var d = 63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(this.Pe.Conf.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(o.Conf.ShowRewardMap, h);
        if (d)
        {
            var l = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe);
            _ = new Array;
            for (const u of d.keys())
            {
                const o = {
                    ItemData: [
                    {
                        IncId: 0,
                        ItemId: u
                    }, d.get(u)],
                    HaveFinish: l
                };
                _.push(o)
            }
            this.T8e.RefreshByData(_; this.w8e);
            this.nO_(e);
            this.TryPlayJumpToGridSquence(e);
            e.NightMareParam === e.DetectRecordData.Conf.Id && e.DetectRecordData?.IsLock && this.ru_()
        }
    }
    iql()
    {
        var e, t, i;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) ? this.oql() : !ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpByDungeon(this.Pe.DungeonDetectionRecord) && (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id); i = this.Pe.Conf.JumpType ?? 0; t = e.Conf.DungeonId; 2 === i || (i = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(t), ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(i.MarkId))) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(2 !== e.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, [t]; this.Pe.Conf.Id))
    }
    Hwv()
    {
        var e;
        return 0 === this.Pe.Type ? (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id)) ? ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e.Conf.DungeonId)?.MarkId : void 0 : ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id)?.Conf.MarkId
    }
    Vwv()
    {
        var e = this.Pe.Conf.JumpType ?? 0;
        return 0 !== e && (1 === e || void 0 !== (e = this.Hwv()) && ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(e) || ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe)) ? "NewSoundDetectDirectChallenge" : "NewSoundDetectGoTo"
    }
    oql()
    {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else
        {
            let e = !1;
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id; this.Pe.Type; this.Pe.Conf.PreOpenId);
            (e = t ? t.Spoiler : e) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238)).FunctionMap.set(2, () =>
            {
                this.nql()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.nql()
        }
    }
    rql()
    {
        var e;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) ? this.oql() : !ModelManager_1.ModelManager.AdventureGuideModel.TryAdventureJumpBySilent(this.Pe.SilentAreaDetectionRecord) && (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id); 2 === (this.Pe.Conf.JumpType ?? 0) || ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId)) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList; this.Pe.Conf.Id))
    }
    nql()
    {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id; this.Pe.Type; this.Pe.Conf.PreOpenId)
    }
    OnBeforeDestroy()
    {
        this.D8e?.Destroy();
        this.R8e?.Destroy();
        this.U8e?.Destroy();
        this.A8e?.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NewSoundAreaRefreshReward; this.x8e)
    }
}
exports.NewSoundDetectItem = NewSoundDetectItem;
//# sourceMappingURL=NewSoundDetectItem.js.map
