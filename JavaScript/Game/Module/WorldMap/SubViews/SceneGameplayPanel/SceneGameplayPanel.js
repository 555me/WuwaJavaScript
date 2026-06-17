"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SceneGameplayPanel = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById");
ExchangeRewardById_1 = require("../../../../../Core/Define/ConfigQuery/ExchangeRewardById");
MapMarkByMarkId_1 = require("../../../../../Core/Define/ConfigQuery/MapMarkByMarkId");
MapMarkPhantomGroupByMarkId_1 = require("../../../../../Core/Define/ConfigQuery/MapMarkPhantomGroupByMarkId");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
HelpController_1 = require("../../../Help/HelpController");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
LevelPlay_1 = require("../../../LevelPlay/LevelPlay");
MapHelper_1 = require("../../../Map/MapHelper");
MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils");
LguiUtil_1 = require("../../../Util/LguiUtil");
TipsListView_1 = require("../TipsListView");
WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA");
WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
SceneGameplayTipGrid_1 = require("./SceneGameplayTipGrid");
HELP_ID = 88;
HELP_ID_2 = 348;
HELP_ID_VISION_SETTLEMENT = 462;
POWER_COST_KEY = "power";
REBORN_TIME_KEY = "reborn";
REWARD_SHARE_COUNT = "reward";
TARGET_ITEM_SHOW_TYPE = 41;
class SceneGameplayPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA
    {

        constructor()
        {

            super(...arguments);
            this.Ymt = void 0;
            this.u2o = void 0;
            this.O2o = void 0;
            this.k2o = void 0;
            this.F2o = void 0;
            this.V2o = void 0;
            this.IRe = void 0;
            this.U2o = void 0;
            this.rFo = void 0;
            this.nFo = !1;
            this.h1d = !1;
            this.cvf = void 0;
            this.mji = () =>
            {

                HelpController_1.HelpController.OpenHelpById(HELP_ID)
            };
            this.XDu = () =>
            {

                this.jbf() ? HelpController_1.HelpController.OpenHelpById(HELP_ID_VISION_SETTLEMENT) : HelpController_1.HelpController.OpenHelpById(HELP_ID_2)
            };
            this.OnDetailBtnClick = () =>
            {

                var e = ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(this.Ymt.Id);
                e.IsOccupied && (e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e.QuestId), UiManager_1.UiManager.OpenView("QuestView", e.TreeConfigId))
            };
            this.OnStripBtnClick = () =>
            {

                ModelManager_1.ModelManager.CalabashModel.OnlyShowBattleFettersTab = !0;
                ModelManager_1.ModelManager.CalabashModel.OnlyMonsterCostShowMaxLevel = 3;
                var e = MapMarkPhantomGroupByMarkId_1.configMapMarkPhantomGroupByMarkId.GetConfig(this.u2o.MarkId);
                ModelManager_1.ModelManager.CalabashModel.OnlyShowPhantomFetterGroupIdList = e.ShowRange, UiManager_1.UiManager.OpenView("CalabashRootView")
            };
            this.aFo = () =>
            {

                UiManager_1.UiManager.OpenView("SilentAreaRewardPreviewPopView"; this.Ymt.RewardId)
            };
            this.OnConfirmBtnClick = () =>
            {

                this.HandleTeleport()
            }
        }
        GetResourceId()
        {

            return "UiView_InstanceEntranceTip_Prefab_2"
        }
        OnStart()
        {

            this.U2o = new TipsListView_1.TipsListView;
            this.U2o.Initialize(this.GetVerticalLayout(5)), super.OnStart()
        }
        OnBeforeDestroy()
        {

            this.U2o.Clear();
            this.rFo = void 0;
            this.O2o && (this.AddChild(this.O2o); this.O2o = void 0);
            this.k2o && (this.AddChild(this.k2o); this.k2o = void 0);
            this.cvf && (this.AddChild(this.cvf); this.cvf = void 0);
            this.F2o = void 0;
            this.V2o = void 0;
            this.cG(), ModelManager_1.ModelManager.CalabashModel.ClearOnlyShowData(), super.OnBeforeDestroy()
        }
        OnShowWorldMapSecondaryUi(e)
        {

            e ? (this.u2o = e; this.LayoutContext.MarkItem = e; this.SetSpriteByPath(this.u2o.IconPath; this.GetSprite(0), !1); this.Ymt = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e.MarkConfig.RelativeId); this.Ymt || (this.Ymt = new LevelPlay_1.LevelPlayInfo(e.MarkConfig.RelativeId); this.Ymt.InitConfig()); this.IRe = void 0; this.nFo = 1 === this.u2o?.MarkConfig?.RelativeSubType || 2 === this.u2o?.MarkConfig?.RelativeSubType; this.SHe(); this.l_i(); this.hFo()) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 17, "玩法弹窗打开错误，地图标记不存在")
        }
        OnCloseWorldMapSecondaryUi()
        {

            this.U2o.Clear();
            this.IRe && (TimerSystem_1.TimerSystem.Remove(this.IRe); this.IRe = void 0);
            this.rFo = void 0, ModelManager_1.ModelManager.CalabashModel.ClearOnlyShowData()
        }
        SHe()
        {

            var e, i;
            t = this.$bf();
            t = (this.F2o = t ? this.u2o?.MarkConfig?.Reward ? ExchangeRewardById_1.configExchangeRewardById.GetConfig(this.u2o.MarkConfig.Reward) : void 0 : this.Ymt.RewardId ? ExchangeRewardById_1.configExchangeRewardById.GetConfig(this.Ymt.RewardId) : void 0; this.V2o = this.Ymt.FirstRewardId ? ExchangeRewardById_1.configExchangeRewardById.GetConfig(this.Ymt.FirstRewardId) : void 0; this.u2o.MarkConfigId);
            r = MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(t);
            r ? (e = (i = this.u2o.IsRelativeFunctionOpen()) ? r.MarkTitle : "UnknownPlace"; this.GetText(1).ShowTextNew(e); e = i ? r.MarkDesc : "UnknownPlaceContent"; this.GetText(4).ShowTextNew(e); this.lFo(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this.LayoutContext); this.GetButton(18).RootUIComp?.SetUIActive(1 === this.u2o.MarkConfig.RelativeSubType); r = !(i = ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(this.Ymt.Id)).IsOccupied && MarkUiUtils_1.MarkUiUtils.IsShowGoto(this.u2o), i.IsOccupied ? this.LayoutContext?.SetConfirmBtnActive(!1) : this.LayoutContext?.SetConfirmBtnActive(!r); this.UpdateMarkItemRelativeLayout(); this.UpdateQuickGotoActive(r); this.InitRewards(); this.W2o()) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 17, "缺少标记配置", ["MarkId", t])
        }
        lFo()
        {

            let e = 0;
            0 < (e = this.F2o?.Cost.has(ItemDefines_1.EItemId.Power) ? this.F2o.Cost.get(ItemDefines_1.EItemId.Power) : e) && ((r = this.U2o.AddItemByKey(POWER_COST_KEY)).SetIconByItemId(ItemDefines_1.EItemId.Power); r.SetClickHelpFunc(this.mji); r.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("CostStamina") ?? ""); r.SetRightText("x" + e.toString()));
            this.rFo = this.U2o.AddItemByKey(REBORN_TIME_KEY);
            this.rFo?.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("LastTimeToRefresh") ?? "");
            this.rFo?.SetHelpButtonVisible(!1);
            this.rFo?.SetActive(!1);
            var i, t;
            r = this.$bf();
            r = (r && (r = this.u2o?.MarkConfig?.MapId; i = this.u2o?.MarkConfig?.RelativeId, ModelManager_1.ModelManager.AdventureGuideModel.IsNightMareHaveConfig(r, i)) && ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestLevelPlayVarAsync(r, i).then(() =>
                {

                    var e;
                    i = ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(this.u2o.MarkConfig.MapId; this.u2o.MarkConfig.RelativeId);
                    i[1] <= 0 || (this.h1d = 0 < i[0]; this.hFo(), (e = this.U2o.AddItemByKey(REWARD_SHARE_COUNT)).SetClickHelpFunc(this.XDu); e.SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("NightMareSceneGameplayPanelTips") ?? ""); e.SetRightText(StringUtils_1.StringUtils.Format("{

                                0
                            }
                            /{

                            1
                        }
                        ",i[0].toString(),i[1].toString())))
                    }); this.F2o?.SharedId ?? 0); 0 < r && 0 < (i = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetShareMaxCount(this.F2o.SharedId)) && (r = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(r), (t = this.U2o.AddItemByKey(REWARD_SHARE_COUNT)).SetLeftText(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("RemainingCollectTimes") ?? ""); t.SetRightText(StringUtils_1.StringUtils.Format("{

                            0
                        }
                        /{

                        1
                    }
                    ",(i-r).toString(),i.toString()));
                    t.SetHelpButtonVisible(!1))
            }
            W2o()
            {

                var e = ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(this.Ymt.Id);
                this.GetItem(12).SetUIActive(e.IsOccupied), e.IsOccupied && (e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(e.QuestId); e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e.TreeConfigId); e = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Quest_Require_Note") ?? "", e.Name); this.GetText(13).SetText(e));
                this.GetItem(17).SetUIActive(1 === this.u2o.MarkConfig.RelativeSubType)
            }
            InitRewards()
            {

                var [e, i, t, r, a] = MapHelper_1.MapHelper.GetDoubleRestAndMaxTimes(this.u2o);
                t = (e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20), r, i, t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(42), a); this.GetText(42).SetUIActive(e)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(42), "Double_reward_tips_02"); this.GetItem(19).SetUIActive(e); this.O2o || (r = this.GetItem(8).GetOwner(); i = this.GetVerticalLayout(7).RootUIComp; this.k2o = new SceneGameplayTipGrid_1.SceneGameplayTipGrid; this.k2o.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, i)); this.O2o = new SceneGameplayTipGrid_1.SceneGameplayTipGrid; this.O2o.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, i)); this.O2o.OnClickPreviewCall = this.aFo; this.cvf = new SceneGameplayTipGrid_1.SceneGameplayTipGridMonster; this.cvf.Initialize(LguiUtil_1.LguiUtil.DuplicateActor(r, i))), ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel);
                a = (this.k2o?.SetBtnPreviewVisible(!1); this.O2o.SetBtnPreviewVisible(this.nFo); this.Ymt.IsFirstPass);
                a ? this.K2o(this.k2o, void 0, 0, "") : this.K2o(this.k2o; this.V2o, t, "FirstReward");
                this.K2o(this.O2o; this.F2o, t, "ProbReward", e);
                this.dvf()
            }
            K2o(e, r, a, i; s = !1)
            {

                if (r)
                {

                    var o = r.PreviewReward;
                    let t = void 0;
                    for (let e = a; 0 <= e; e--)
                        if (o.has(e))
                        {

                            t = o.get(e).MapIntInt;
                            break
                        } if (!t)
                    {

                        var n = r.RewardId;
                        let i = 0;
                        for (let e = a; 0 <= e; e--)
                            if (n.has(e))
                            {

                                i = n.get(e);
                                break
                            } i && 0 < i && ((M = DropPackageById_1.configDropPackageById.GetConfig(i)) ? t = M.DropPreview : Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 17, "兑换奖励表配置的掉落ID读取不到掉落奖励", ["兑换奖励ID", r.Id]))
                    }
                    if (1 === this.u2o.MarkConfig.RelativeSubType)
                    {

                        var h, _, l;
                        M = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
                        d = ConfigManager_1.ConfigManager.CalabashConfig?.GetCalabashConfigByLevel(M);
                        g = [];
                        for ([h] of t) this._Fo(h) && (_ = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(h); l = d.QualityDropWeight.get(_.QualityId) ?? 0; _.ShowTypes.includes(TARGET_ITEM_SHOW_TYPE)) && l <= 0 && _ && g.push(h);
                        g.forEach(e =>
                        {

                            t.delete(e)
                        })
                    }
                    else this.$bf() && (t = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(r.RewardIdCalabash));
                    t ? (e.Refresh(t, i, !1, !1, s); e.SetUiActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 17, "读取不到奖励配置", ["兑换奖励ID", r.Id], ["WorldLevel", a]); e.SetUiActive(!1))
                }
                else e.SetUiActive(!1)
            }
            _Fo(e)
            {

                e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
                return 7 === e || 0 === e
            }
            l_i()
            {

                let e = "";
                var i = !ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(this.Ymt.Id).IsOccupied && MarkUiUtils_1.MarkUiUtils.IsShowGoto(this.u2o);
                i = (e = i ? this.u2o.IsTracked ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack" : "TeleportFastMove", ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(e));
                this.LayoutContext?.SetConfirmBtnText(i);
                this.TrackBtn.SetLocalText(e)
            }
            hFo()
            {

                var i = TimeUtil_1.TimeUtil.GetServerTime();
                t = this.Ymt.RefreshTime;
                if (t < i) this.cG();
                else if (this.$bf() && !this.h1d) this.cG();
                else
                {

                    t = t - i;
                    let e = void 0;
                    e = t < TimeUtil_1.TimeUtil.Minute ? "" + Math.floor(t) + ConfigManager_1.ConfigManager.TextConfig.GetTextById("Second") : t < TimeUtil_1.TimeUtil.Hour ? "" + Math.floor(t / TimeUtil_1.TimeUtil.Minute) + ConfigManager_1.ConfigManager.TextConfig.GetTextById("Minute") : "" + Math.floor(t / TimeUtil_1.TimeUtil.Hour) + ConfigManager_1.ConfigManager.TextConfig.GetTextById("Hour");
                    this.rFo?.SetRightText(e), void 0 === this.IRe && this.tGo()
                }
            }
            dvf()
            {

                if (this.jbf())
                {

                    this.cvf?.SetUiActive(!0);
                    var e = this.Ymt?.Children ?? [];
                    i = new Map;
                    for (const a of e)
                    {

                        var t = a.split("_");
                        t = t[t.length - 1];
                        t = MathUtils_1.MathUtils.StringToNumber(t);
                        if (t)
                        {

                            t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t; this.Ymt.MapId);
                            if (t)
                            {

                                t = (0, IComponent_1.getComponent)(t.ComponentsData, "SpawnMonsterComponent");
                                if (t)
                                    for (const s of t.SpawnMonsterConfigs)
                                        if (s.TargetsToAwake)
                                            for (const o of s.TargetsToAwake)
                                            {

                                                var r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(o; this.Ymt.MapId);
                                                r && (r = (0, IComponent_1.getComponent)(r.ComponentsData, "VisionCaptureComponent")) && (r = r.VisionCaptureId; r = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemByMonsterId(r)) && 0 !== r.length && (r = r[0], i.set(r, (i.get(r) ?? 0) + 1))
                                            }
                            }
                        }
                    }
                    e = new Map(Array.from(i.entries()).sort((e, i) => i[0].Rarity - e[0].Rarity).map(([e, i]) => [e.ItemId, i]));
                    this.cvf?.Refresh(e, "GuaiWuJuLuo_MonInfo", !0, !1, !1)
                }
                else this.cvf?.SetUiActive(!1)
            }
            tGo()
            {

                this.rFo?.SetActive(!0);
                this.IRe = TimerSystem_1.TimerSystem.Forever(() =>
                {

                    this.hFo()
                }, TimeUtil_1.TimeUtil.InverseMillisecond)
            }
            cG()
            {

                void 0 !== this.IRe && TimerSystem_1.TimerSystem.Has(this.IRe) && (TimerSystem_1.TimerSystem.Remove(this.IRe); this.IRe = void 0; this.rFo?.SetActive(!1))
            }
            $bf()
            {

                return 9 === this.u2o?.MarkConfig?.RelativeSubType || 10 === this.u2o?.MarkConfig?.RelativeSubType
            }
            jbf()
            {

                return 10 === this.u2o?.MarkConfig?.RelativeSubType
            }
            OnRefreshPanel()
            {

                this.l_i()
            }
        }
        exports.SceneGameplayPanel = SceneGameplayPanel;
        //# sourceMappingURL=SceneGameplayPanel.js.map
