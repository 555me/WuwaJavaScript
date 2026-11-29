"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeeklyRogueController = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
AsyncTask_1 = require("../../World/Task/AsyncTask");
TaskSystem_1 = require("../../World/Task/TaskSystem");
ActivityControllerBase_1 = require("../Activity/ActivityControllerBase");
ActivityManager_1 = require("../Activity/ActivityManager");
CombatMessage_1 = require("../CombatMessage/CombatMessage");
ErrorCodeController_1 = require("../ErrorCode/ErrorCodeController");
ItemHintController_1 = require("../ItemHint/ItemHintController");
LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController");
SplashScreenTask_1 = require("../SplashScreen/SplashScreenTask");
WeatherController_1 = require("../Weather/WeatherController");
WeeklyRogueSubView_1 = require("./View/WeeklyRogueSubView");
WeeklyRogueData_1 = require("./WeeklyRogueData");
class WeeklyRogueController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.DSe = (e, o) =>
        {
            ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew?.OnQuestStateChange(e, o)
        };
        this.IsNeedShowDailyActivityWeekly = !1;
        this.nye = () =>
        {
            var e;
            this.IsNeedShowDailyActivityWeekly && (this.IsNeedShowDailyActivityWeekly = !1; e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
            {
                ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideView("DailyActivityTabView", 2, () =>
                {
                    ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask()
                })
            }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e))
        };
        this.uV_ = e =>
        {
            ModelManager_1.ModelManager.WeeklyRogueModel.CurrentLayer = e.iqs;
            ModelManager_1.ModelManager.WeeklyRogueModel.MaxLayer = e.rqs;
            var o = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRoomPoolConfig(e.CL_);
            r = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyRoomType(e.vqs);
            ModelManager_1.ModelManager.WeeklyRogueModel.CurrentRoomTypeId = r.RoomType;
            ModelManager_1.ModelManager.WeeklyRogueModel.CurrentRoomId = e.CL_;
            ModelManager_1.ModelManager.WeeklyRogueModel.CurrentScore = e.SMs, StringUtils_1.StringUtils.IsEmpty(o?.RoomsMusicState) ? ModelManager_1.ModelManager.WeeklyRogueModel.CurrentRoomMusicState = r.RoomsMusicState : ModelManager_1.ModelManager.WeeklyRogueModel.CurrentRoomMusicState = o.RoomsMusicState, 0 !== e.pqs ? ModelManager_1.ModelManager.WeatherModel.GetWorldWeatherActor().ChangeWeather(e.pqs, 0) : WeatherController_1.WeatherController.StopWeather()
        };
        this.FYd = e =>
        {
            e = {
                CurrentInGameScore: e.fu1,
                MaxInGameScore: e.tBs
            };
            UiManager_1.UiManager.OpenView("WeeklyRogueResultCheckView", e)
        };
        this.gH_ = e =>
        {
            ModelManager_1.ModelManager.WeeklyRogueModel.CurrencyDictMap.clear();
            for (const r of Object.keys(e.V2s))
            {
                var o = e.V2s[r];
                ModelManager_1.ModelManager.WeeklyRogueModel.SetCurrency(Number(r), o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerCurrencyChange, Number(r))
            }
        };
        this.$_c = e =>
        {
            for (const a of Object.keys(e.V2s))
            {
                var o = Number(a);
                r = ModelManager_1.ModelManager.WeeklyRogueModel.GetCurrency(o);
                t = e.V2s[a];
                r = r + t;
                0 < t && ItemHintController_1.ItemHintController.AddRoguelikeItemList(o, t), ModelManager_1.ModelManager.WeeklyRogueModel.SetCurrency(o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerCurrencyChange, o)
            }
        };
        this.dV_ = e =>
        {
            UiManager_1.UiManager.OpenView("WeeklyRogueSettleView", e)
        };
        this.mV_ = n =>
        {
            var e = () =>
            {
                this.GotoNextRoomRequest(!1)
            };
            o = () =>
            {
                var e = new AsyncTask_1.AsyncTask("WeeklyRoguelikeSubLevelChangeTask", async () =>
                {
                    ModelManager_1.ModelManager.SubLevelLoadingModel.ScreenEffect = 1;
                    const [o, r] = this.UWa(n);
                    if (0 === o.length && 0 === r.length) await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(15, 3, "WeeklyRogueController_SubLevelNotify", 0);
                    else
                    {
                        var e = Vector_1.Vector.Create(n.iPs, n.rPs, n.gqs);
                        t = new UE.Rotator(0, n.fqs, 0);
                        await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(15, 3, "WeeklyRogueController_SubLevelNotify", 0);
                        const a = new CustomPromise_1.CustomPromise;
                        ControllerHolder_1.ControllerHolder.SubLevelController.ChangeSubLevel(o, r, 0, e, t; e =>
                        {
                            e ? a.SetResult(!0) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "周常肉鸽子关卡加载失败", ["unloads", o], ["newLoads", r])
                        }), await a.Promise
                    }
                    return await this.GotoNextRoomRequest(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(15, "WeeklyRogueController_SubLevelNotify", 1), !0
                });
                TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run()
            };
            if (n.p9u && LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.WeeklyRogueExtraEnterTips, !0)) return e = {
                CurScore: n.fu1,
                MaxScore: n.tBs,
                ConfirmFunc: o,
                CancelFunc: e
            }, UiManager_1.UiManager.OpenView("WeeklyRogueExtraRoomConfirmView", e), void LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.WeeklyRogueExtraEnterTips, !1);
            o()
        };
        this.j7_ = r =>
        {
            var e = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleBlackFlowerCost();
            let t = !1;
            e = {
                SinglePowerCost: e,
                RewardCallBack: (e, o) =>
                {
                    t = !0;
                    this.BlackFlowerRewardRequest(r.A5n, !0; 2 === e, o)
                },
                CloseCallBack: () =>
                {
                    t || this.BlackFlowerRewardRequest(r.A5n, !1, !1, -1)
                },
                AvailableSilentArea: r.oAf,
                FreeCount: ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.FreeCount,
                FreeMax: ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.FreeCountMax
            };
            UiManager_1.UiManager.OpenView("WeeklyRoguePhantomRewardView", e)
        };
        this.fV_ = e =>
        {
            ModelManager_1.ModelManager.WeeklyRogueModel.UpdateInstInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueInstDataUpdate)
        };
        this.NewLinkStage = Protocol_1.Aki.Protocol.qn1.Proto_NewLinkStageNone;
        this.vBu = void 0;
        this.br1 = e =>
        {
            this.NewLinkStage = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "NewLinkNotify", ["stage";
this.NewLinkStage]);
            e === Protocol_1.Aki.Protocol.qn1.Proto_Burst ? this.cJu() : this.yBu()
        }
    }
    static get Instance()
    {
        var e = ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "OpenSystemWeeklyRogueToken controller is null")
    }
    OnOpenView(e)
    {
        UiManager_1.UiManager.OpenView("WeeklyRogueActivityView", 0)
    }
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityRogue21"
    }
    OnCreateSubPageComponent(e)
    {
        return new WeeklyRogueSubView_1.WeeklyRogueSubView
    }
    OnCreateActivityData(e)
    {
        return new WeeklyRogueData_1.WeeklyRogueData
    }
    OnGetIsOpeningActivityRelativeView()
    {
        throw new Error("Method not implemented.")
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuestStateChange; this.DSe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNewLinkStatusChanged; this.br1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuestStateChange; this.DSe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNewLinkStatusChanged; this.br1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    MarkAutoOpenDailyActivityWeekly()
    {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.IsOpenedViewByWorld;
        ModelManager_1.ModelManager.WeeklyRogueModel.IsOpenedViewByWorld = !1;
        this.IsNeedShowDailyActivityWeekly = !e
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(29091; this.uV_), Net_1.Net.Register(21276; this.dV_), Net_1.Net.Register(24303; this.mV_), Net_1.Net.Register(18542; this.fV_), Net_1.Net.Register(26642; this.j7_), Net_1.Net.Register(21446; this.gH_), Net_1.Net.Register(28859; this.$_c), Net_1.Net.Register(23792; this.FYd)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(29091), Net_1.Net.UnRegister(21276), Net_1.Net.UnRegister(24303), Net_1.Net.UnRegister(18542), Net_1.Net.UnRegister(26642), Net_1.Net.UnRegister(21446), Net_1.Net.UnRegister(28859), Net_1.Net.UnRegister(23792)
    }
    UWa(o)
    {
        return [o.fL_.filter(e => !o.mL_.includes(e)), o.mL_.filter(e => !o.fL_.includes(e))]
    }
    SelectOptionRequest(o)
    {
        var e = new Protocol_1.Aki.Protocol.yN_;
        e.RHn = ModelManager_1.ModelManager.WeeklyRogueModel.CurrentBindId;
        e.c5n = ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry.c5n, Net_1.Net.Call(24924, e; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24924, e.lvs), o?.(!1)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "选择选项成功", ["选项索引:", ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry.c5n], ["当前BindId:", ModelManager_1.ModelManager.WeeklyRogueModel.CurrentBindId]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueSelectOption), o?.(!0)) : o?.(!1)
        })
    }
    async SelectArtifactRequest()
    {
        var e = new Protocol_1.Aki.Protocol.f9u;
        e = (e.bN_ = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId; e.c5n = ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry.c5n, await Net_1.Net.CallAsync(16297, e));
        return !!e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16297), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 38, "[WeeklyRogue] 神器选择成功", ["Index", ModelManager_1.ModelManager.WeeklyRogueModel.SelectEntry.c5n]), !0))
    }
    InstanceSettleRequest(o)
    {
        var e = new Protocol_1.Aki.Protocol.CN_;
        Net_1.Net.Call(22164, e; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22164), o?.(!1)) : (ModelManager_1.ModelManager.WeeklyRogueModel.HasLastInfo() && (ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.LastInstInfo = void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "打开结算界面"), o?.(!0)) : o?.(!1)
        })
    }
    async GotoNextRoomRequest(e = !0)
    {
        var o = new Protocol_1.Aki.Protocol.dN_;
        e = (o.C9u = e, await Net_1.Net.CallAsync(16498, o));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16498) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "进入下一层成功"), ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() && ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(15)))
    }
    BlackFlowerRewardRequest(e, o, r, t)
    {
        var a = new Protocol_1.Aki.Protocol.U7_;
        a.A5n = e;
        a.k7_ = r;
        a.lUl = o;
        a.nAf = t, Net_1.Net.Call(19950, a; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19950) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "黑花奖励领取成功"), o && (ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.FreeCount = e.rAf - e.iAf; ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.FreeCountMax = e.rAf))
        })
    }
    RogueWeeklyStartRequest(e)
    {
        var o = new Protocol_1.Aki.Protocol.MN_;
        o.bN_ = ModelManager_1.ModelManager.WeeklyRogueModel.CycleId;
        o.fUs = e, Net_1.Net.Call(24983, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24983) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "进入周常成功")
        })
    }
    async RogueWeeklyArtifactSelectStartRequest()
    {
        var e = new Protocol_1.Aki.Protocol.d9u;
        e = await Net_1.Net.CallAsync(17371, e);
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17371) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 38, "[WeeklyRogue] 开始神器选择"), await UiManager_1.UiManager.OpenViewAsync("WeeklyRogueSelectArtifactView", e.UN_)))
    }
    MultiRogueWeeklyRewardRequest()
    {
        var e = new Protocol_1.Aki.Protocol.u8u;
        e.w6n = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.Id;
        const o = ModelManager_1.ModelManager.WeeklyRogueModel.GetScoreRewardData().DataPageList[0].DataList.flatMap(e => 1 === e.RewardState && void 0 !== e.Id ? [e.Id] : []);
        0 !== o.length && (e.v9n = o, Net_1.Net.Call(21766, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21766) : (o.forEach(e =>
            {
                ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.SetScoreRewardState(e, Protocol_1.Aki.Protocol.zps.ovs)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRewardPopUpView, ModelManager_1.ModelManager.WeeklyRogueModel.GetScoreRewardData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WeeklyRogueRedDotInfoRefresh), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 35, "周常积分奖励领取成功"))
        }))
    }
    async RogueWeeklyLastInfoRequest()
    {
        var e = new Protocol_1.Aki.Protocol.Btc;
        e = (e.w6n = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.Id, await Net_1.Net.CallAsync(26357, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26357) : ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.LastInstInfo = e.LN_)
    }
    async OpenTokenSelectViewById(e)
    {
        ModelManager_1.ModelManager.WeeklyRogueModel.CurrentBindId = e;
        var o;
        r = ModelManager_1.ModelManager.WeeklyRogueModel.GetOptionByBindId(e);
        return r ? (o = this.GetViewNameByType(r.h5n)) ? void 0 !== await UiManager_1.UiManager.OpenViewAsync(o, r) : (Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "获取视图名失败", ["boardId", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "获取选项数据失败", ["boardId", e]), !1)
    }
    GetViewNameByType(e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.HN_.wmv:
                return "WeeklyRogueShop";
            case Protocol_1.Aki.Protocol.HN_.Proto_CommonBuff:
                return "WeeklyRogueSelectToken";
            case Protocol_1.Aki.Protocol.HN_.Proto_Unknow:
                return;
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 35, "未知选项类型", ["optionType", e]))
        }
    }
    RequestNewLinkBurst()
    {
        var e;
        return this.NewLinkStage === Protocol_1.Aki.Protocol.qn1.CTs && !!(e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity) && (CombatMessage_1.CombatNet.Send(28706, e, Protocol_1.Aki.Protocol.kn1.create()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "周常肉鸽Link爆发请求"), !0)
    }
    cJu()
    {
        if (ModelManager_1.ModelManager.WeeklyRogueModel?.CheckIsInWeeklyRogue())
        {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity;
            o = e.GetComponent(193);
            r = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleConfig()?.LinkId;
            if (r)
            {
                r = ConfigManager_1.ConfigManager.BattleLinkConfig?.GetLinkDataConfig(r);
                if (r)
                {
                    var t = ControllerHolder_1.ControllerHolder.BattleLinkController.GetMessageId();
                    if (t)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "周常肉鸽进入Link爆发状态, 添加Buff");
                        var a = MathUtils_1.MathUtils.LongToBigInt(t);
                        for (const l of r.BuffIdsInBrust)
                        {
                            var n = Number(l);
                            o.AddBuff(n,
                            {
                                InstigatorId: o.CreatureDataId,
                                Reason: "周常肉鸽link增加buff",
                                PreMessageId: a
                            });
                            this.vBu || (this.vBu = []);
                            this.vBu.push(n)
                        }
                        for (const i of r.BulletIdsInBrust) ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(e, i.toString(), void 0,
                        {}, a)
                    }
                }
            }
        }
    }
    yBu()
    {
        if (this.vBu && 0 !== this.vBu.length)
        {
            if (ModelManager_1.ModelManager.WeeklyRogueModel?.CheckIsInWeeklyRogue())
            {
                var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)?.GetComponent(193);
                if (e)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "周常肉鸽离开Link爆发状态, 移除Buff");
                    for (const o of this.vBu) e.RemoveBuff(o, -1, "周常肉鸽离开Link爆发状态")
                }
            }
            this.vBu.length = 0
        }
    }
}
exports.WeeklyRogueController = WeeklyRogueController;
//# sourceMappingURL=WeeklyRogueController.js.map
