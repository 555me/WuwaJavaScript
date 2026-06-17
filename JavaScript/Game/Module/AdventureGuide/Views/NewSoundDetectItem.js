"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundDetectItem = exports.NewSoundDetectItemData = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConditionGroupData_1 = require("../../Activity/ConditionGroupData"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    RoleDevelopItemRoleBadge_1 = require("../../Common/RoleDevelop/RoleDevelopItemRoleBadge"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    EditBattleTeamController_1 = require("../../EditBattleTeam/EditBattleTeamController"),
    InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController"),
    LordGymController_1 = require("../../LordGym/LordGymController"),
    LordGymDefine_1 = require("../../LordGym/LordGymDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    NewSoundDetectRewardItem_1 = require("./NewSoundDetectRewardItem"),
    NewSoundLordItem_1 = require("./NewSoundLordItem"),
    NewSoundNormalItem_1 = require("./NewSoundNormalItem"),
    NewSoundNoSoundAreaItem_1 = require("./NewSoundNoSoundAreaItem"),
    NewSoundTeachItem_1 = require("./NewSoundTeachItem"),
    NewSoundTowerItem_1 = require("./NewSoundTowerItem"),
    NewSoundVisionItem_1 = require("./NewSoundVisionItem"),
    NewSoundWeeklyRogueItem_1 = require("./NewSoundWeeklyRogueItem");
class NewSoundDetectItemData {
    constructor() {
        this.DetectRecordData = void 0, this.TracingList = void 0, this.NightMareParam = 0
    }
}
exports.NewSoundDetectItemData = NewSoundDetectItemData;
class NewSoundDetectItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.T8e = void 0, this.Pe = void 0, this.ZAt = void 0, this.L8e = void 0, this
            .D8e = void 0, this.R8e = void 0, this.U8e = void 0, this.A8e = void 0, this.Z4_ = void 0, this
            .DAp = void 0, this.xAp = void 0, this.oO_ = void 0, this.oQp = void 0, this.YVe = () => {
                return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
            }, this.P8e = () => {
                if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
                else if (6 === this.Pe.Conf?.Secondary || 62 === this.Pe.Conf?.Secondary) {
                    const i = this.Pe.Conf.SubDungeonId;
                    var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(94),
                        t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Pe.Conf.Name);
                    e.SetTextArgs(t), e.FunctionMap.set(2, () => {
                        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(i)
                            .FightFormationId,
                            e = ConfigManager_1.ConfigManager.EditBattleTeamConfig
                            .GetFightFormationConfig(e)
                            ?.AutoRole;
                        if (0 < (e?.length ?? 0)) {
                            var t = new Array;
                            for (const o of e) t.push(ConfigManager_1.ConfigManager.RoleConfig
                                .GetTrialRoleIdConfigByGroupId(o));
                            e = {
                                Kah: this.Pe.Conf.Id
                            }, e = (ModelManager_1.ModelManager.InstanceDungeonModel
                                .InstanceEnterContentText.Vah = e, InstanceDungeonController_1
                                .InstanceDungeonController.PrewarTeamFightRequest(i, t, 0, 0), this
                                .Pe.Conf.Secondary);
                            6 !== e && 62 !== e || ModelManager_1.ModelManager.AdventureGuideModel
                                .SetRoleTutorialNew(this.Pe.Conf.Id)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 5, "未配置出战人物")
                    }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
                } else {
                    if (29 === this.Pe.Conf.Secondary) return (t = ModelManager_1.ModelManager.WeeklyRogueModel
                        ?.ActivityData) ? (e = {
                        MarkId: t.GetCycleConfig()
                            .MapMark,
                        MarkType: 6
                    }, void UiManager_1.UiManager.OpenView("WorldMapView", e)) : void(Log_1.Log
                        .CheckError() && Log_1.Log.Error("WeeklyRogue", 34, "点击周常肉鸽追踪 活动数据为空"));
                    if (61 === this.Pe.Conf?.Secondary) {
                        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel())
                        return void ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("ErrorCode_600064_Text");
                        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
                        return void ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("ErrorCode_200172_Text");
                        t = this.Pe.Conf.AdditionalId, e = ConfigManager_1.ConfigManager.LordGymConfig
                            .GetLordGymEntranceConfig(t), e = (ModelManager_1.ModelManager.LordGymModel
                                .EntranceEntityId = t, ModelManager_1.ModelManager.LordGymModel
                                .EntryChallengeId = t, e.LordGymList), e = ConfigManager_1.ConfigManager
                            .LordGymConfig?.GetLordGymConfig(e[0]);
                        if (!e) return;
                        if (3 === e.Version) return ModelManager_1.ModelManager.LordGymModel
                            .SkipBossSelectInFlow = !0, void ControllerHolder_1.ControllerHolder
                            .InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1
                                .THIRD_ENTRANCE_ID);
                        if (1 === e.Version) return ModelManager_1.ModelManager.LordGymModel
                            .SkipBossSelectInFlow = !0, void LordGymController_1.LordGymController
                            .OpenLordGymViaGuide(1, t);
                        if (2 === e.Version) return ModelManager_1.ModelManager.LordGymModel
                            .SkipBossSelectInFlow = !0, void LordGymController_1.LordGymController
                            .OpenLordGymViaGuide(2, t);
                        if (4 === e.Version) return void ControllerHolder_1.ControllerHolder
                            .InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1
                                .THIRD5_ENTRANCE_ID)
                    }
                    0 === this.Pe.Type ? this.iql() : this.rql()
                }
            }, this.x8e = e => {
                if (63 !== this.Pe.Conf.Secondary && 64 !== this.Pe.Conf.Secondary) {
                    var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(this.Pe.Conf
                            .ShowRewardMap, e),
                        o = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe),
                        i = new Array;
                    for (const n of t.keys()) {
                        var r = [{
                            IncId: 0,
                            ItemId: n
                        }, t.get(n)];
                        i.push({
                            ItemData: r,
                            HaveFinish: o
                        })
                    }
                    this.T8e.RefreshByData(i, this.w8e)
                }
            }, this.w8e = () => {
                this.T8e?.ContentItem && this.T8e?.ScrollToLeft(0)
            }, this.ru_ = () => {
                var t = [];
                for (const n of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(this.Pe.Conf
                        .LockCon)) {
                    var o, i = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(n);
                    let e = -1;
                    i.AccessId && (o = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(i.AccessId), e =
                        o.SkipName);
                    const r = {
                        ConditionId: n,
                        ConditionTextId: i.Description,
                        IsFinished: !1,
                        AccessId: i.AccessId,
                        AccessType: e
                    };
                    t.push(r)
                }
                const r = new ConditionGroupData_1.ConditionGroupData(this.Pe.Conf.LockCon, t);
                UiManager_1.UiManager.OpenView("CommonConditionView", r)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.ru_]
        ]
    }
    async OnBeforeStartAsync() {
        this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.ZAt.SetFunction(this.P8e), this.oO_ = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(0), this.YVe), this.D8e = new NewSoundLordItem_1.NewSoundLordItem,
            this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem, this.U8e = new NewSoundTeachItem_1
            .NewSoundTeachItem, this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem, this.Z4_ =
            new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem, this.DAp = new NewSoundVisionItem_1
            .NewSoundVisionItem, this.xAp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem, this.oQp =
            new RoleDevelopItemRoleBadge_1.RoleDevelopItemRoleBadge, await Promise.all([this.D8e
                .CreateByActorAsync(this.GetItem(2)
                    .GetOwner()), this.R8e.CreateByActorAsync(this.GetItem(5)
                    .GetOwner()), this.U8e.CreateByActorAsync(this.GetItem(4)
                    .GetOwner()), this.A8e.CreateByActorAsync(this.GetItem(3)
                    .GetOwner()), this.Z4_.CreateByActorAsync(this.GetItem(10)
                    .GetOwner()), this.DAp.CreateByActorAsync(this.GetItem(13)
                    .GetOwner()), this.xAp.CreateByActorAsync(this.GetItem(14)
                    .GetOwner()), this.oQp.CreateByActorAsync(this.GetItem(15)
                    .GetOwner())
            ])
    }
    SyncStart() {
        this.ZAt = new ButtonItem_1.ButtonItem, this.ZAt.CreateThenShowByActor(this.GetItem(1)
                .GetOwner()), this.ZAt.SetFunction(this.P8e), this.oO_ = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(0), this.YVe), this.D8e = new NewSoundLordItem_1.NewSoundLordItem,
            this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem, this.U8e = new NewSoundTeachItem_1
            .NewSoundTeachItem, this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem, this.Z4_ =
            new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem, this.DAp = new NewSoundVisionItem_1
            .NewSoundVisionItem, this.xAp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem, this.oQp =
            new RoleDevelopItemRoleBadge_1.RoleDevelopItemRoleBadge, this.D8e.CreateByActor(this.GetItem(2)
                .GetOwner()), this.R8e.CreateByActor(this.GetItem(5)
                .GetOwner()), this.U8e.CreateByActor(this.GetItem(4)
                .GetOwner()), this.A8e.CreateByActor(this.GetItem(3)
                .GetOwner()), this.Z4_.CreateByActor(this.GetItem(10)
                .GetOwner()), this.DAp.CreateByActor(this.GetItem(13)
                .GetOwner()), this.xAp.CreateByActor(this.GetItem(14)
                .GetOwner()), this.oQp.CreateByActor(this.GetItem(15)
                .GetOwner())
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NewSoundAreaRefreshReward, this.x8e)
    }
    nO_(e) {
        (e.TracingList?.includes(e.DetectRecordData.Conf.Id) ?? !1) && this.oO_?.PlayLevelSequenceByName(
            "Track")
    }
    Refresh(e, t, o) {
        const i = e.DetectRecordData;
        this.Pe = i, this.L8e?.SetUiActive(!1);
        var r = i.Conf.Secondary;
        switch (r) {
            case 61:
                this.D8e?.SetUiActive(!0), this.L8e = this.D8e;
                break;
            case 28:
            case 5:
                this.A8e?.SetUiActive(!0), this.L8e = this.A8e;
                break;
            case 6:
                this.U8e?.SetUiActive(!0), this.L8e = this.U8e;
                break;
            case 29:
                this.Z4_?.SetUiActive(!0), this.L8e = this.Z4_;
                break;
            case 7:
            case 21:
                this.DAp?.SetUiActive(!0), this.L8e = this.DAp;
                break;
            case 22:
                this.xAp?.SetUiActive(!0), this.L8e = this.xAp;
                break;
            default:
                this.R8e?.SetUiActive(!0), this.L8e = this.R8e
        }
        this.L8e?.Update(e);
        var n = ModelManager_1.ModelManager.RoleDevelopModel,
            s = void 0 !== this.oQp && void 0 !== n && 0 !== n.DevTargetRoleId && n
            .GetDevelopRoleDeficitDetectionIdSet()
            .has(i.Conf.Id),
            s = (this.oQp?.SetUiActive(s), s && this.oQp.SetRoleHeadIconPath(n.GetDevelopRoleSmallIconPath()),
                ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(i)),
            n = s || !i.IsLock,
            a = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionNewContentOpen(i);
        this.GetItem(7)
            .SetUIActive(s), this.ZAt?.SetUiActive(n), 63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf
            .Secondary || 61 === this.Pe.Conf.Secondary ? (this.GetItem(6)
                .SetUIActive(!1), this.GetItem(11)
                .SetUIActive(!n)) : (this.GetItem(6)
                .SetUIActive(!n), this.GetItem(11)
                .SetUIActive(!1)), 6 === r || 62 === r ? (n = ModelManager_1.ModelManager.AdventureGuideModel
                .IsRoleTutorialNew(i.Conf.Id) && !ModelManager_1.ModelManager.AdventureGuideModel
                .IsDetectionFinished(this.Pe), this.GetItem(9)
                .SetUIActive(n)) : (r = !s && a, this.GetItem(9)
                .SetUIActive(r));
        let l = 0;
        if (0 === i.Type) {
            n = i.Conf;
            if (n.SubDungeonId && !ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(n
                .SubDungeonId) && 6 === i.Conf.Secondary) return
        } else {
            s = i.Conf;
            61 === i.Conf.Secondary && (l = s.AdditionalId)
        }
        let h = 0;
        l && (a = ModelManager_1.ModelManager.LordGymModel.GetHasFinishLord(l), h = a + 1), h = 0 !== h ? h :
            ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel;
        var d = 63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf.Secondary ? ConfigManager_1.ConfigManager
            .AdventureModuleConfig.GetNightMareShowReward(this.Pe.Conf.ShowRewardMapCalabash) : ConfigManager_1
            .ConfigManager.AdventureModuleConfig.GetShowReward(i.Conf.ShowRewardMap, h);
        if (d) {
            var _ = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe),
                u = new Array;
            for (const g of d.keys()) {
                const i = {
                    ItemData: [{
                        IncId: 0,
                        ItemId: g
                    }, d.get(g)],
                    HaveFinish: _
                };
                u.push(i)
            }
            this.T8e.RefreshByData(u, this.w8e), this.nO_(e), e.NightMareParam === e.DetectRecordData.Conf.Id &&
                e.DetectRecordData?.IsLock && this.ru_()
        }
    }
    iql() {
        if (ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe)) this.oql();
        else {
            var e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id),
                t = this.Pe.Conf.JumpType ?? 0,
                o = this.Pe.Conf.InstanceDungeonEntranceId ?? 0,
                i = e.Conf.DungeonId;
            if (1 === t) this.aI0(o, i);
            else if (2 === t) {
                const r = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(i);
                void(ModelManager_1.ModelManager.MapModel.IsConfigMarkIdUnlock(r.MarkId) ? this.aI0(o, i) : (
                        ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0),
                        ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(
                            2 !== e.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki
                            .Protocol.r8n.Proto_SilentArea, [i], this.Pe.Conf.Id), ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TeleportMarkNotUnlock")
                        ))
            } else {
                const r = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(i);
                ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(r.MarkId) && (
                    ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0),
                    ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(2 !== e
                        .Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n
                        .Proto_SilentArea, [i], this.Pe.Conf.Id))
            }
        }
    }
    aI0(e, t) {
        0 < e ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(e) :
            EditBattleTeamController_1.EditBattleTeamController.PlayerOpenEditBattleTeamView(t, !1, !1)
    }
    oql() {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else {
            let e = !1;
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id,
                this.Pe.Type, this.Pe.Conf.PreOpenId);
            (e = t ? t.Spoiler : e) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238))
                .FunctionMap.set(2, () => {
                    this.nql()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.nql()
        }
    }
    rql() {
        var e, t, o, i;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) ? this.oql() : (e =
            ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id), t =
            this.Pe.Conf.JumpType ?? 0, o = this.Pe.Conf.InstanceDungeonEntranceId ?? 0, 1 === t ? (i = e
                .Conf.DungeonId ?? 0, this.aI0(o, i)) : 2 === t ? (i = e.Conf.DungeonId ?? 0, ModelManager_1
                .ModelManager.MapModel.IsConfigMarkIdUnlock(e.Conf.MarkId) ? this.aI0(o, i) : (
                    ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0),
                    ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(
                        Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, this.Pe.Conf.Id
                        ), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "TeleportMarkNotUnlock"))) : ControllerHolder_1.ControllerHolder
            .AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (ModelManager_1.ModelManager
                .AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder
                .AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea,
                    e.Conf.LevelPlayList, this.Pe.Conf.Id)))
    }
    nql() {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id,
            this.Pe.Type, this.Pe.Conf.PreOpenId)
    }
    OnBeforeDestroy() {
        this.D8e?.Destroy(), this.R8e?.Destroy(), this.U8e?.Destroy(), this.A8e?.Destroy(), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.NewSoundAreaRefreshReward, this.x8e)
    }
}
exports.NewSoundDetectItem = NewSoundDetectItem;
//# sourceMappingURL=NewSoundDetectItem.js.map
