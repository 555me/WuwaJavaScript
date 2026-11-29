"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreInfoItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
LordGymEntranceSetAll_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceSetAll");
MapMarkByMarkId_1 = require("../../../../Core/Define/ConfigQuery/MapMarkByMarkId");
MapNoteById_1 = require("../../../../Core/Define/ConfigQuery/MapNoteById");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
MapDefine_1 = require("../../Map/MapDefine");
MapUtil_1 = require("../../Map/MapUtil");
MingSuDefine_1 = require("../../MingSu/MingSuDefine");
QuestController_1 = require("../../QuestNew/Controller/QuestController");
LguiUtil_1 = require("../../Util/LguiUtil");
WorldMapDefine_1 = require("../WorldMapDefine");
WorldMapNoteItem_1 = require("../WorldMapNoteItem");
WorldMapPlayPointItem_1 = require("../WorldMapPlayPointItem");
ExploreItem_1 = require("./ExploreItem");
class ExploreInfoItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ExploreItem = new ExploreItem_1.ExploreItem;
        this.x3o = [];
        this.e2l = [];
        this.WorldMapUiEntity = void 0;
        this.ShowMode = 0;
        this.qfc = !1;
        this.P3o = !1;
        this.yzi = void 0;
        this.VAd = void 0;
        this.B4o = (t, e) => e.MapNoteConfig.Rank - t.MapNoteConfig.Rank;
        this.b4o = t =>
        {
            this.WorldMapUiEntity.QuickNavigateComponent.NavigateTo(t, 0, !0)
        };
        this.jAd = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(9);
            return t && this.YYa(t) && ModelManager_1.ModelManager.RoguelikeModel?.GetMapNoteShowState() && t ?
            {
                MapNoteId: 9,
                ClickCallBack: this.b4o,
                MapNoteConfig: t,
                MapMarkId: t.MarkIdMap.get(1)
            } : void 0
        };
        this.HAd = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(13);
            if (t)
            {
                var e = this.YYa(t);
                if (e)
                    if (ModelManager_1.ModelManager.ActivityPermanentRogueModel?.GetMapNoteShowState()) return {
                        MapNoteId: 13,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: t,
                        MapMarkId: t.MarkIdMap.get(1)
                    }
            }
        };
        this.$Ad = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(14);
            if (t)
            {
                var e = this.YYa(t);
                if (e)
                    if (ModelManager_1.ModelManager.WeeklyRogueModel.GetMapNoteShowState()) return {
                        MapNoteId: 14,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: t,
                        MapMarkId: ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew?.GetCycleConfig()?.MapMark
                    }
            }
        };
        this.yKa = () => this.t9f(10, MingSuDefine_1.DARK_COAST_POOL_CONFIG_ID);
        this.WAd = () => this.t9f(2, MingSuDefine_1.MING_SU_POOL_CONFIG_ID);
        this.QAd = () => this.t9f(12, MingSuDefine_1.PUPU_VILLAGE_POOL_CONFIG_ID);
        this.yhm = () => this.t9f(15, MingSuDefine_1.PUPU_VILLAGE_QIQIU_POOL_CONFIG_ID);
        this.i9f = () => this.t9f(16, MingSuDefine_1.LAHAILUOSHENGXIA_POOL_CONFIG_ID);
        this.r9f = () => this.t9f(17, MingSuDefine_1.RILINGCOLLECT_POOL_CONFIG_ID);
        this.oWC = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(19);
            return t && this.YYa(t) && this.nWC(t) && ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp() ?
            {
                MapNoteId: 19,
                ClickCallBack: this.b4o,
                MapNoteConfig: t,
                MapMarkId: t.MarkIdMap.get(1)
            } : void 0
        };
        this.sWC = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(18);
            if (t && this.YYa(t) && this.nWC(t))
            {
                var e;
                i = ModelManager_1.ModelManager.VillageInfrModel;
                for (const a of i.GetAllTreeData())
                    if (i.GetCanTreeLevelUp(a.Id)) return e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(a.Id),
                    {
                        MapNoteId: 18,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: t,
                        MapMarkId: e.MarkId
                    }
            }
        };
        this.rTv = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(21);
            if (t && this.YYa(t) && this.nWC(t))
            {
                var e = t.MarkIdMap.keys().next().value;
                if (e)
                {
                    var i = t.MarkIdMap.get(e);
                    if (i)
                    {
                        i = MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(i);
                        if (i)
                        {
                            var a = i.EntityConfigId;
                            if (ModelManager_1.ModelManager.DollGrabModel.CanDeliveryDollByAreaId(i.MapId, a)) return {
                                MapNoteId: 21,
                                ClickCallBack: this.b4o,
                                MapNoteConfig: t,
                                MapMarkId: t.MarkIdMap.get(e)
                            }
                        }
                    }
                }
            }
        };
        this.zD0 = () => this.t9f(22, MingSuDefine_1.MENGZHOU_POOL_CONFIG_ID);
        this.t9f = (t, e) =>
        {
            var i = MapNoteById_1.configMapNoteById.GetConfig(t);
            if (i && this.YYa(i))
            {
                var a = ModelManager_1.ModelManager.MingSuModel;
                r = a.GetDragonPoolInstanceById(e);
                if (r)
                {
                    var s = r.GetDragonPoolLevel();
                    o = r.IsMaxLevel();
                    if (!o) return o = r.GetNeedCoreCount(s) - r.GetHadCoreCount();
                    s = a.GetTargetDragonPoolCoreById(e), o <= a.GetItemCount(s) && i ?
                    {
                        MapNoteId: t,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: i,
                        MapMarkId: i.MarkIdMap.get(e)
                    } : void 0
                }
            }
        };
        this.KAd = () =>
        {
            var t = MapNoteById_1.configMapNoteById.GetConfig(3);
            return t && ModelManager_1.ModelManager.WorldMapModel.WorldMapId === MapDefine_1.BIG_WORLD_MAP_ID && ModelManager_1.ModelManager.TowerModel.CanGetRewardAllDifficulties() && t ?
            {
                MapNoteId: 3,
                ClickCallBack: this.b4o,
                MapNoteConfig: t,
                MapMarkId: t.MarkIdMap.get(1)
            } : void 0
        };
        this.N4o = () =>
        {
            var t = ModelManager_1.ModelManager.ExploreLevelModel.GetCountryExploreLevelData(WorldMapDefine_1.HUANG_LONG_COUNTRY_ID);
            if (t && t.CanLevelUp())
            {
                t = MapNoteById_1.configMapNoteById.GetConfig(5);
                if (t)
                    if (this.YYa(t)) return {
                        MapNoteId: 5,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: t,
                        MapMarkId: t.MarkIdMap.get(1)
                    }
            }
        };
        this.O4o = () =>
        {
            var t = ModelManager_1.ModelManager.LordGymModel.GetCanFightLordGym();
            if (0 !== t)
            {
                var e = MapNoteById_1.configMapNoteById.GetConfig(8);
                if (e)
                    if (this.YYa(e)) return t = ModelManager_1.ModelManager.LordGymModel.GetMarkIdByLordGymId(t),
                    {
                        MapNoteId: 8,
                        ClickCallBack: this.b4o,
                        MapNoteConfig: e,
                        MapMarkId: t
                    }
            }
        };
        this.uql = () =>
        {
            var e = MapNoteById_1.configMapNoteById.GetConfig(11);
            if (e && this.YYa(e))
            {
                var i;
                a = ModelManager_1.ModelManager.LordGymModel;
                let t = 0;
                for (const s of LordGymEntranceSetAll_1.configLordGymEntranceSetAll.GetConfigList())
                {
                    var r = s.MapNoteUnlockCondition;
                    if (r)
                        if (!ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !1)) continue;
                    for (const o of s.LordEntranceList)
                        if (!a.IsNewLordGymEntranceRecord(o) && !a.GetGymEntranceAllFinish(o))
                        {
                            t = o;
                            break
                        } if (0 < t) break
                }
                if (!(t <= 0)) return i = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceConfig(t).MarkId,
                {
                    MapNoteId: 11,
                    ClickCallBack: this.b4o,
                    MapNoteConfig: e,
                    MapMarkId: i
                }
            }
        };
        this.XAd = () =>
        {
            var e = MapNoteById_1.configMapNoteById.GetConfig(4);
            if (this.YYa(e))
            {
                var a = e.QuestIdList;
                let i = 0;
                t = !1;
                for (const s of a)
                {
                    var r = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(s);
                    if (2 === r || 1 === r)
                    {
                        i = s;
                        t = !0;
                        break
                    }
                }
                return t && e ?
                {
                    MapNoteId: 4,
                    ClickCallBack: t =>
                    {
                        var e = () =>
                        {
                            var t;
                            e = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest().Id;
                            e === i && void 0 !== (t = ModelManager_1.ModelManager.QuestNewModel.TryGetMapMarkIdByQuestId(e)) && (this.WorldMapUiEntity.QuickNavigateComponent.NavigateTo(t, 12, !0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Quest", 38, "选中鸣域等阶升级任务", ["QuestId", e], ["MarkID", t])
                        };
                        ModelManager_1.ModelManager.QuestNewModel.IsTrackingQuest(i) ? e() : QuestController_1.QuestNewController.RequestTrackQuest(i, !0, 2, 0, e)
                    },
                    MapNoteConfig: e
                } : void 0
            }
        };
        this.KI0 = () =>
        {
            if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10156))
            {
                var t = ModelManager_1.ModelManager.SheriffModel.GetTodoCount();
                if (void 0 !== t && 0 !== t)
                {
                    var e;
                    i = MapNoteById_1.configMapNoteById.GetConfig(20);
                    if (i) return e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Desc),
                    {
                        MapNoteId: 20,
                        ClickCallBack: () =>
                        {
                            this.VAd?.(() =>
                            {
                                ActivityControllerHolder_1.ActivityControllerHolder.SheriffController?.OpenSheriffMap()
                            })
                        },
                        MapNoteConfig: i,
                        CustomDesc: StringUtils_1.StringUtils.Format(e, t.toString())
                    }
                }
            }
        };
        this.g2l = () =>
        {
            this.VAd?.(() =>
            {
                var t = this.p2l();
                t.forEach(t =>
                {
                    ModelManager_1.ModelManager.ExploreProgressModel.SetLocalShowNoteIdMap(t.MapNoteId)
                });
                this.WorldMapUiEntity?.SecondaryUiComponent.ShowWorldMapNotePanel(this.yzi, t);
                this.YAd()
            })
        };
        this.SetWorldMapSelfShow = t =>
        {
            this.ShowMode = t
        };
        this.RefreshWorldMapSelfShow = t =>
        {
            this.XSm()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[3, UE.UIButtonComponent], [6, UE.UIItem], [5, UE.UIItem], [4, UE.UIItem], [0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.g2l]]
    }
    async Init(t, e, i)
    {
        await Promise.all([this.CreateThenShowByActorAsync(t.GetOwner());
this.q7l(e)]);
        this.yzi = i
    }
    SetInfo(t, e)
    {
        this.WorldMapUiEntity = t;
        this.VAd = e
    }
    async OnBeforeStartAsync()
    {
        await this.ExploreItem.Init(this.GetItem(2))
    }
    OnStart()
    {
        this.GetItem(1).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1)
    }
    UpdateNoteOrPlayProgress()
    {
        this.T2l();
        this.L2l(), ModelManager_1.ModelManager.AreaModel.IsExistRecommendPlayPoint() ? (this.n2l(); this.YAd(); this.SKl(!0)) : (this.o5o(); this.LQl(!1))
    }
    LQl(t)
    {
        this.GetButton(3)?.RootUIComp.SetUIActive(t)
    }
    SKl(t)
    {
        (this.GetButton(3)?.RootUIComp.GetParentAsUIItem())?.SetUIActive(t)
    }
    YAd()
    {
        var t = this.A2l();
        e = ModelManager_1.ModelManager.ExploreProgressModel.GetLocalShowNoteIdMap();
        let i = !1;
        a = !1;
        r = !1;
        for (const o of t)
        {
            var s = o();
            if (s && this.D2l(s.MapNoteConfig) && (i = !0, e.has(s.MapNoteConfig.Id) || (r = !0); 1 === s.MapNoteConfig.Style))
            {
                a = !0;
                break
            }
        }
        this.UpdateBtnRedOrNew(a, r);
        this.LQl(i)
    }
    UpdateBtnRedOrNew(t, e)
    {
        this.GetItem(6).SetUIActive(t);
        t = !t && e;
        this.qfc !== t && (this.qfc = t; this.GetItem(5).SetUIActive(t))
    }
    A2l()
    {
        return [this.WAd;
this.KAd;
this.XAd;
this.N4o;
this.O4o;
this.uql;
this.jAd;
this.HAd;
this.$Ad;
this.yKa;
this.QAd;
this.yhm;
this.i9f;
this.r9f;
this.oWC;
this.sWC;
this.KI0;
this.rTv;
this.zD0]
    }
    D2l(t)
    {
        return !t.Disable && (0 === (t = t.ConditionId) || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(t.toString(), void 0))
    }
    n2l()
    {
        var t = this.ExploreItem?.ExploreData;
        t?.LogInfo();
        this.O7l(t?.GetShowRecommendExploreItemDataList())
    }
    O7l(t)
    {
        t?.forEach((t, e) =>
        {
            t.LogInfo();
            let i = this.e2l[e];
            i ? i.UpdateAreaItemData(t) : (e = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(4); this.GetItem(0)), (i = new WorldMapPlayPointItem_1.WorldMapPlayPointItem).Init(e, t); this.e2l.push(i))
        })
    }
    async ResumeRecommendSequence()
    {
        if (this.e2l.length)
        {
            this.ExploreItem?.ExploreData?.SaveLocalAreaExplorePlayState(), await Promise.all(this.e2l.map(async t => t.CheckFinish()));
            let e = 0;
            await Promise.all(this.e2l.map(async t =>
            {
                t.CheckPlayPointStateSequence(), t.ExploreData?.IsNewRecommendPlay && await t.ResumeSequence(++e)
            }))
        }
    }
    async q7l(t)
    {
        var e = MapUtil_1.MapUtil.GetWorldMapLevelOneAreaId();
        e && await ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(e)?.CheckUpdatePlayPointData(), t && t !== e && await ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(t)?.CheckUpdatePlayPointData()
    }
    T2l()
    {
        for (const t of this.x3o) t.GetRootItem().SetUIActive(!1)
    }
    L2l()
    {
        for (const t of this.e2l) t.HideMe()
    }
    o5o()
    {
        var e = this.p2l();
        for (let t = 0; t < e.length; t++)
        {
            var i = e[t];
            this.m5o(i, t), ModelManager_1.ModelManager.ExploreProgressModel.SetLocalShowNoteIdMap(i.MapNoteConfig.Id)
        }
        var t = 0 < e.length;
        t && this.F7l();
        this.SKl(t)
    }
    N7l()
    {
        this.x3o.forEach(t =>
        {
            t.PlayStartToPause()
        })
    }
    F7l()
    {
        var t = this.ExploreItem?.ExploreData;
        t = (t?.LogInfo(), t?.GetLocalFinishRecommendExploreItems());
        t?.length && (this.O7l(t); this.N7l())
    }
    async ResumeMapNoteSequence()
    {
        this.x3o.length && this.e2l.length && (this.ExploreItem?.ExploreData?.ClearLocalAreaExplorePlayState(), await Promise.all(this.e2l.map(async t => t.CheckFinish())), await Promise.all(this.x3o.map(async (t, e) => t.ResumeSequence(e))))
    }
    p2l()
    {
        var t = [];
        for (const i of this.A2l())
        {
            var e = i();
            e && this.D2l(e.MapNoteConfig) && t.push(e)
        }
        return t.sort(this.B4o), t
    }
    YYa(t)
    {
        t = t.MapId;
        return 0 === t || t === this.WorldMapUiEntity.MapId
    }
    nWC(t)
    {
        t = t.QuestIdList;
        if (0 === t.length) return !0;
        const e = ModelManager_1.ModelManager.QuestNewModel;
        return t.every(t => e.CheckQuestFinished(t))
    }
    m5o(t, e)
    {
        this.x3o.length > e ? (this.x3o[e].UpdateNoteItem(t.MapNoteId, t.ClickCallBack, t.MapMarkId, t.CustomDesc); this.x3o[e].GetRootItem().SetUIActive(!0)) : (e = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(1); this.GetItem(0)); e = new WorldMapNoteItem_1.WorldMapNoteItem(e); this.x3o.push(e), e.UpdateNoteItem(t.MapNoteId, t.ClickCallBack, t.MapMarkId, t.CustomDesc))
    }
    DestroyMapNotes()
    {
        for (const t of this.x3o) t.Destroy();
        this.x3o.length = 0
    }
    DestroyMapPlayPoints()
    {
        for (const t of this.e2l) t.Destroy();
        this.e2l.length = 0
    }
    SetMapNotesState(t)
    {
        t !== this.P3o && (this.P3o = t; this.GetItem(0).SetUIActive(t))
    }
    UpdateAreaProgress()
    {
        var t = MapUtil_1.MapUtil.GetWorldMapLevelOneAreaId();
        t ? (this.XSm(); this.ExploreItem.SetActive(!0); this.ExploreItem.Update(t)) : this.ExploreItem.SetActive(!1)
    }
    XSm()
    {
        this.SetUiActive(0 === this.ShowMode)
    }
}
exports.ExploreInfoItem = ExploreInfoItem;
//# sourceMappingURL=ExploreInfoItem.js.map
