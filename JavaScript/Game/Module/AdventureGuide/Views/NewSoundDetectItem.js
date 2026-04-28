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
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController"),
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
        super(...arguments), this.T8e = void 0, this.Pe = void 0, this.ZAt = void 0, this.L8e = void 0, this.D8e = void 0, this.R8e = void 0, this.U8e = void 0, this.A8e = void 0, this.Z4_ = void 0, this.ccp = void 0, this.dcp = void 0, this.oO_ = void 0, this.YVe = () => {
            return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
        }, this.P8e = () => {
            if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection");
            else if (6 === this.Pe.Conf?.Secondary || 62 === this.Pe.Conf?.Secondary) {
                const o = this.Pe.Conf.SubDungeonId;
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(94),
                    t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Pe.Conf.Name);
                e.SetTextArgs(t), e.FunctionMap.set(2, () => {
                    var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(o).FightFormationId,
                        e = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(e)?.AutoRole;
                    if (0 < (e?.length ?? 0)) {
                        var t = new Array;
                        for (const i of e) t.push(ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleIdConfigByGroupId(i));
                        e = {
                            Kah: this.Pe.Conf.Id
                        }, e = (ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Vah = e, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(o, t, 0, 0), this.Pe.Conf.Secondary);
                        6 !== e && 62 !== e || ModelManager_1.ModelManager.AdventureGuideModel.SetRoleTutorialNew(this.Pe.Conf.Id)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 5, "未配置出战人物")
                }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            } else {
                if (29 === this.Pe.Conf.Secondary) return (t = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityData) ? (e = {
                    MarkId: t.GetCycleConfig().MapMark,
                    MarkType: 6
                }, void UiManager_1.UiManager.OpenView("WorldMapView", e)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 34, "点击周常肉鸽追踪 活动数据为空"));
                0 === this.Pe.Type ? this.iql() : this.rql()
            }
        }, this.x8e = e => {
            if (63 !== this.Pe.Conf.Secondary && 64 !== this.Pe.Conf.Secondary) {
                var t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(this.Pe.Conf.ShowRewardMap, e),
                    i = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe),
                    o = new Array;
                for (const r of t.keys()) {
                    var n = [{
                        IncId: 0,
                        ItemId: r
                    }, t.get(r)];
                    o.push({
                        ItemData: n,
                        HaveFinish: i
                    })
                }
                this.T8e.RefreshByData(o, this.w8e)
            }
        }, this.w8e = () => {
            this.T8e?.ContentItem && this.T8e?.ScrollToLeft(0)
        }, this.ru_ = () => {
            var t = [];
            for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(this.Pe.Conf.LockCon)) {
                var i, o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                let e = -1;
                o.AccessId && (i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId), e = i.SkipName);
                const n = {
                    ConditionId: r,
                    ConditionTextId: o.Description,
                    IsFinished: !1,
                    AccessId: o.AccessId,
                    AccessType: e
                };
                t.push(n)
            }
            const n = new ConditionGroupData_1.ConditionGroupData(this.Pe.Conf.LockCon, t);
            UiManager_1.UiManager.OpenView("CommonConditionView", n)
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
            [14, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.ru_]
        ]
    }
    async OnBeforeStartAsync() {
        this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.ZAt.SetFunction(this.P8e), this.oO_ = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.YVe), this.D8e = new NewSoundLordItem_1.NewSoundLordItem, this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem, this.U8e = new NewSoundTeachItem_1.NewSoundTeachItem, this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem, this.Z4_ = new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem, this.ccp = new NewSoundVisionItem_1.NewSoundVisionItem, this.dcp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem, await Promise.all([this.D8e.CreateByActorAsync(this.GetItem(2).GetOwner()), this.R8e.CreateByActorAsync(this.GetItem(5).GetOwner()), this.U8e.CreateByActorAsync(this.GetItem(4).GetOwner()), this.A8e.CreateByActorAsync(this.GetItem(3).GetOwner()), this.Z4_.CreateByActorAsync(this.GetItem(10).GetOwner()), this.ccp.CreateByActorAsync(this.GetItem(13).GetOwner()), this.dcp.CreateByActorAsync(this.GetItem(14).GetOwner())])
    }
    SyncStart() {
        this.ZAt = new ButtonItem_1.ButtonItem, this.ZAt.CreateThenShowByActor(this.GetItem(1).GetOwner()), this.ZAt.SetFunction(this.P8e), this.oO_ = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this.YVe), this.D8e = new NewSoundLordItem_1.NewSoundLordItem, this.R8e = new NewSoundNormalItem_1.NewSoundNormalItem, this.U8e = new NewSoundTeachItem_1.NewSoundTeachItem, this.A8e = new NewSoundTowerItem_1.NewSoundTowerItem, this.Z4_ = new NewSoundWeeklyRogueItem_1.NewSoundWeeklyRogueItem, this.ccp = new NewSoundVisionItem_1.NewSoundVisionItem, this.dcp = new NewSoundNoSoundAreaItem_1.NewSoundNoSoundAreaItem, this.D8e.CreateByActor(this.GetItem(2).GetOwner()), this.R8e.CreateByActor(this.GetItem(5).GetOwner()), this.U8e.CreateByActor(this.GetItem(4).GetOwner()), this.A8e.CreateByActor(this.GetItem(3).GetOwner()), this.Z4_.CreateByActor(this.GetItem(10).GetOwner()), this.ccp.CreateByActor(this.GetItem(13).GetOwner()), this.dcp.CreateByActor(this.GetItem(14).GetOwner())
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NewSoundAreaRefreshReward, this.x8e)
    }
    nO_(e) {
        (e.TracingList?.includes(e.DetectRecordData.Conf.Id) ?? !1) && this.oO_?.PlayLevelSequenceByName("Track")
    }
    Refresh(e, t, i) {
        const o = e.DetectRecordData;
        this.Pe = o, this.L8e?.SetUiActive(!1);
        var n = o.Conf.Secondary;
        switch (n) {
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
                this.ccp?.SetUiActive(!0), this.L8e = this.ccp;
                break;
            case 22:
                this.dcp?.SetUiActive(!0), this.L8e = this.dcp;
                break;
            default:
                this.R8e?.SetUiActive(!0), this.L8e = this.R8e
        }
        this.L8e?.Update(e);
        var r = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(o),
            s = r || !o.IsLock,
            a = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionNewContentOpen(o);
        this.GetItem(7).SetUIActive(r), this.ZAt?.SetUiActive(s), 63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf.Secondary ? (this.GetItem(6).SetUIActive(!1), this.GetItem(11).SetUIActive(!s)) : (this.GetItem(6).SetUIActive(!s), this.GetItem(11).SetUIActive(!1)), 6 === n || 62 === n ? (s = ModelManager_1.ModelManager.AdventureGuideModel.IsRoleTutorialNew(o.Conf.Id) && !ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe), this.GetItem(9).SetUIActive(s)) : (n = !r && a, this.GetItem(9).SetUIActive(n));
        let h = 0;
        if (0 === o.Type) {
            s = o.Conf;
            if (s.SubDungeonId && !ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.SubDungeonId) && 6 === o.Conf.Secondary) return
        } else {
            r = o.Conf;
            61 === o.Conf.Secondary && (h = r.AdditionalId)
        }
        let d = 0;
        h && (a = ModelManager_1.ModelManager.LordGymModel.GetHasFinishLord(h), d = a + 1), d = 0 !== d ? d : ModelManager_1.ModelManager.AdventureGuideModel.CurrentShowLevel;
        var l = 63 === this.Pe.Conf.Secondary || 64 === this.Pe.Conf.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(this.Pe.Conf.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(o.Conf.ShowRewardMap, d);
        if (l) {
            var _ = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(this.Pe),
                u = new Array;
            for (const c of l.keys()) {
                const o = {
                    ItemData: [{
                        IncId: 0,
                        ItemId: c
                    }, l.get(c)],
                    HaveFinish: _
                };
                u.push(o)
            }
            this.T8e.RefreshByData(u, this.w8e), this.nO_(e), e.NightMareParam === e.DetectRecordData.Conf.Id && e.DetectRecordData?.IsLock && this.ru_()
        }
    }
    iql() {
        var e, t;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) ? this.oql() : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id), t = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e.Conf.DungeonId), ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(t.MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(2 !== e.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, [e.Conf.DungeonId], this.Pe.Conf.Id)))
    }
    oql() {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else {
            let e = !1;
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id, this.Pe.Type, this.Pe.Conf.PreOpenId);
            (e = t ? t.Spoiler : e) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238)).FunctionMap.set(2, () => {
                this.nql()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.nql()
        }
    }
    rql() {
        var e;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByData(this.Pe) ? this.oql() : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id), ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, this.Pe.Conf.Id)))
    }
    nql() {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id, this.Pe.Type, this.Pe.Conf.PreOpenId)
    }
    OnBeforeDestroy() {
        this.D8e?.Destroy(), this.R8e?.Destroy(), this.U8e?.Destroy(), this.A8e?.Destroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NewSoundAreaRefreshReward, this.x8e)
    }
}
exports.NewSoundDetectItem = NewSoundDetectItem;
//# sourceMappingURL=NewSoundDetectItem.js.map