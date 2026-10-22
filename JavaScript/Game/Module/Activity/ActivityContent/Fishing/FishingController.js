"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FishingController = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringBuilder_1 = require("../../../../../Core/Utils/StringBuilder");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
Global_1 = require("../../../../Global");
FishingQteController_1 = require("../../../../LevelGamePlay/FishingQte/FishingQteController");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../../Ui/Base/UiControllerBase");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
TeleportMisc_1 = require("../../../Teleport/TeleportMisc");
DockyardItemBlockOriginalData_1 = require("./Dockyard/Base/DockyardItemBlockOriginalData");
DockyardCageViewModel_1 = require("./Dockyard/Cage/DockyardCageViewModel");
DockyardInteractViewModel_1 = require("./Dockyard/Interact/DockyardInteractViewModel");
DockyardViewModel_1 = require("./Dockyard/Main/DockyardViewModel");
DockyardWareHouseViewModel_1 = require("./Dockyard/WareHouse/DockyardWareHouseViewModel");
FishingDefine_1 = require("./FishingDefine");
FishingLevelUpData_1 = require("./FishingTips/FishingLevelUpData");
FISHING_SHIP_DEAD_TIME = 1300;
class FishingController extends UiControllerBase_1.UiControllerBase
{
    static OpenDockyardView()
    {
        var e = new DockyardViewModel_1.DockyardViewModel;
        UiManager_1.UiManager.OpenView("DockyardView", e)
    }
    static OpenDockyardWareHouseView(e = !1)
    {
        var o = new DockyardWareHouseViewModel_1.DockyardWareHouseViewModel;
        o.InGameplayFlow = e, UiManager_1.UiManager.OpenView("DockyardWareHouseView", o)
    }
    static async OpenDockyardCageView(e)
    {
        var o = new DockyardCageViewModel_1.DockyardCageViewModel;
        o.ConfigId = e, await UiManager_1.UiManager.OpenViewAsync("DockyardCageView", o)
    }
    static OpenDockyardInteractView(e, o)
    {
        var r = new DockyardInteractViewModel_1.DockyardInteractViewModel;
        r.ConfigId = e;
        r.ActionIncId = o, UiManager_1.UiManager.OpenView("DockyardInteractView", r)
    }
    static OpenDockyardShopView(e = void 0)
    {
        ModelManager_1.ModelManager.FunctionModel.IsOpen(10077) ? UiManager_1.UiManager.OpenView("DockyardShopMainView", e) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_NotOpenFunction")
    }
    static OpenFishingTechRootView()
    {
        UiManager_1.UiManager.OpenView("FishingTechRootView")
    }
    static OpenFishingHandBookView()
    {
        UiManager_1.UiManager.OpenView("FishingHandBookView")
    }
    static OpenFishingQuestView()
    {
        UiManager_1.UiManager.OpenView("FishingQuestView")
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("FishingQuestView", FishingController.$N_, "FishingController.CanOpenFishingQuestView"), UiManager_1.UiManager.AddOpenViewCheckFunction("FishingHandBookView", FishingController.WN_, "FishingController.CanOpenHandBookView"), UiManager_1.UiManager.AddOpenViewCheckFunction("FishingTechRootView", FishingController.QN_, "FishingController.CanOpenTechRootView"), UiManager_1.UiManager.AddOpenViewCheckFunction("DockyardShopMainView", FishingController.KN_, "FishingController.CanOpenDockyardShopView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("FishingQuestView", FishingController.$N_), UiManager_1.UiManager.RemoveOpenViewCheckFunction("FishingHandBookView", FishingController.WN_), UiManager_1.UiManager.RemoveOpenViewCheckFunction("FishingTechRootView", FishingController.QN_), UiManager_1.UiManager.RemoveOpenViewCheckFunction("DockyardShopMainView", FishingController.KN_)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.JYl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.JYl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.u1_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.v7t)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.JYl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.JYl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.u1_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.v7t)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(19875; e =>
        {}), Net_1.Net.Register(16082; e =>
        {
            e = e.RT_;
            e && (ModelManager_1.ModelManager.DockyardModel.UpdateDockyardData(e.OT_), ModelManager_1.ModelManager.FishingModel.GetShipData().RefreshData(e); 0 === MathUtils_1.MathUtils.LongToNumber(e.F4n)) && ModelManager_1.ModelManager.MapModel.RemoveFishingShipMarkAndCache()
        }), Net_1.Net.Register(20945; e =>
        {
            ModelManager_1.ModelManager.DockyardModel.SetTrawlDataListFromServer(e.QT_)
        }), Net_1.Net.Register(29078; e =>
        {
            ModelManager_1.ModelManager.FishingModel.UpdateFishingTechData(e.rb_)
        }), Net_1.Net.Register(28244; e =>
        {
            ModelManager_1.ModelManager.FishingModel.RefreshHandBookData(e.AT_), ModelManager_1.ModelManager.FishingModel.FishingItemHandBookUnlockTraceList.push(...e.WA_)
        }), Net_1.Net.Register(26235; e =>
        {
            ModelManager_1.ModelManager.FishingModel.RefreshHandBookDataReward(e.ob_)
        }), Net_1.Net.Register(25515; e =>
        {
            ModelManager_1.ModelManager.FishingModel.AddCageDataFromServer(e.nb_, e.sb_)
        }), Net_1.Net.Register(17940; e =>
        {
            e.ab_ && (e.eTs ? ModelManager_1.ModelManager.FishingModel.RemoveOneFishingPointData(e.nb_, e.ab_) : ModelManager_1.ModelManager.FishingModel.RefreshFishingPointData(e.nb_, e.ab_))
        }), Net_1.Net.Register(16073; e =>
        {
            e.ab_ && (e.eTs ? ModelManager_1.ModelManager.FishingModel.RemoveTempFishingPointData(e.ab_) : ModelManager_1.ModelManager.FishingModel.SetTempFishingPointData(e.nb_, e.ab_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshTempFishingPointNum))
        }), Net_1.Net.Register(28002; e =>
        {}), Net_1.Net.Register(22817; e =>
        {
            for (const o of e.lb_) ModelManager_1.ModelManager.DockyardModel.SetTrawlData(o);
            for (const r of e._b_) ModelManager_1.ModelManager.DockyardModel.SetWareHouseData(r)
        }), Net_1.Net.Register(15366; e =>
        {
            ModelManager_1.ModelManager.FishingModel.RoleTalkIds = e.UT_
        }), Net_1.Net.Register(25098; e =>
        {
            ModelManager_1.ModelManager.FishingModel.UpdateInteractData(e.DT_)
        }), Net_1.Net.Register(28710; e =>
        {
            ModelManager_1.ModelManager.FishingQuestModel.CurrentTraceEntrust !== e.LT_ && (ModelManager_1.ModelManager.FishingQuestModel.CurrentTraceEntrust = e.LT_, ModelManager_1.ModelManager.FishingQuestModel.TraceEntrust());
            ModelManager_1.ModelManager.FishingQuestModel.EntrustRefreshCostRatio = e.y$_, ModelManager_1.ModelManager.FishingQuestModel.UpdateEntrusts(e.bT_)
        }), Net_1.Net.Register(19589; this.Hx_), Net_1.Net.Register(23503; e =>
        {
            ModelManager_1.ModelManager.FishingModel.UnlockPort.push(...e.BT_)
        }), Net_1.Net.Register(15355; this.w4_), Net_1.Net.Register(18702; e =>
        {
            ModelManager_1.ModelManager.FishingModel.UnlockShipSkin.push(...e.Nws)
        }), Net_1.Net.Register(17589; e =>
        {
            var o = ModelManager_1.ModelManager.FishingModel.GetShipData();
            o.SetLastPortId(e.XP_);
            o.SetIsInPortInternal(e.GT_)
        })
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(19875), Net_1.Net.UnRegister(16082), Net_1.Net.UnRegister(20945), Net_1.Net.UnRegister(29078), Net_1.Net.UnRegister(28244), Net_1.Net.UnRegister(26235), Net_1.Net.UnRegister(25515), Net_1.Net.UnRegister(17940), Net_1.Net.UnRegister(28002), Net_1.Net.UnRegister(22817), Net_1.Net.UnRegister(15366), Net_1.Net.UnRegister(25098), Net_1.Net.UnRegister(28710), Net_1.Net.UnRegister(19589), Net_1.Net.UnRegister(23503), Net_1.Net.UnRegister(15355), Net_1.Net.UnRegister(18702)
    }
    static dQ_()
    {
        var e;
        this.mQ_() && (e = ModelManager_1.ModelManager.FishingModel.GetFishingLevelUpInfo(), ModelManager_1.ModelManager.FishingModel.ClearLastFishingExp(), UiManager_1.UiManager.OpenView("FishingLevelUpView", e))
    }
    static RequestMultiFishingIllustratedRewardRequest(e)
    {
        var o = Protocol_1.Aki.Protocol.S8u.create();
        o.N6n = e, Net_1.Net.Call(25002, o; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28177)
        })
    }
    static e8_(e, o)
    {
        if (ModelManager_1.ModelManager.DockyardModel.IsPrintLog)
        {
            var r = new StringBuilder_1.StringBuilder;
            for (const i of e) r.Append("\n"), r.Append(`IcId: ${i.b9n}, ItemId: ${i.L8n}, RowIndex: ${i.l8n.rPs}, ColumnIndex: ${i.l8n.iPs}, Rotate: ` + i.EXl);
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Dockyard", 10, "输出请求前的背包数据信息", ["请求类型", o], ["背包道具信息", r.ToString()])
        }
    }
    static RequestFishingCabinPut(r)
    {
        var e = Protocol_1.Aki.Protocol.Q0_.create();
        e.IXl = r.Type;
        e.s5n = r.RequestId ?? 0;
        e.ZYl = r.LeftDataList;
        e.ezl = r.RightDataList;
        e.tzl = r.RemoveIncId ?? 0;
        this.e8_(r.RightDataList, r.Type), Net_1.Net.Call(27290, e; e =>
        {
            var o;
            e && ((o = e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) || ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27309), r.Callback?.(o))
        })
    }
    static RequestFishingQuickSell(r)
    {
        var e = Protocol_1.Aki.Protocol.z0_.create();
        Net_1.Net.Call(19986, e; e =>
        {
            var o;
            e && ((o = e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) || ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24478), r(o))
        })
    }
    static TryRequestFishingSell(e, o, r, i)
    {
        ModelManager_1.ModelManager.FishingQuestModel.OnFishingItemSell(o, r, () =>
        {
            this.RequestFishingSell(e, i)
        }) || this.RequestFishingSell(e, i)
    }
    static RequestFishingSell(e, r)
    {
        var o = Protocol_1.Aki.Protocol.tv_.create();
        o.izl = e, Net_1.Net.Call(18289, o; e =>
        {
            var o;
            e && ((o = e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) || ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23025), r(o))
        })
    }
    static RequestFishingSailingRequest(o, e, r)
    {
        var i = Protocol_1.Aki.Protocol.rv_.create();
        i.nZl = o;
        i.sZl = e, Net_1.Net.Call(21616, i; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20883) : (UiManager_1.UiManager.CloseView("SailingView"), UiManager_1.UiManager.CloseView("FishingDockView"), ModelManager_1.ModelManager.FishingModel.SaveLocalSailingIsFix(o); 1 === r ? ControllerHolder_1.ControllerHolder.TimeOfDayController.AdjustTime(FishingDefine_1.SAILING_DAY_TIME, Protocol_1.Aki.Protocol.C4s.Proto_LevelPlayAuto) : 2 === r && ControllerHolder_1.ControllerHolder.TimeOfDayController.AdjustTime(FishingDefine_1.SAILING_NIGHT_TIME, Protocol_1.Aki.Protocol.C4s.Proto_LevelPlayAuto), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFishingSailing, ModelManager_1.ModelManager.FishingQuestModel.CurrentTraceEntrust)))
        })
    }
    static RequestFishingShipFixRequest()
    {
        var e = Protocol_1.Aki.Protocol.uv_.create();
        Net_1.Net.Call(15255, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21934)
        })
    }
    static RequestFishingEntrustHandInRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.nv_.create();
        r.X6n = e;
        r.k9n = o, Net_1.Net.Call(19706, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28305) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingRefreshQuestView, !1), ModelManager_1.ModelManager.FishingQuestModel.AutoTraceEntrust()))
        })
    }
    static RequestFishingEntrustTrace(e)
    {
        var o = Protocol_1.Aki.Protocol.av_.create();
        o.X6n = e, Net_1.Net.Call(21717, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29628); ModelManager_1.ModelManager.FishingQuestModel.TraceFormClick = !1) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingRefreshQuestView, !0))
        })
    }
    static RequestFishingEntrustRefresh(e)
    {
        var o = Protocol_1.Aki.Protocol.lv_.create();
        o.X6n = e, Net_1.Net.Call(22223, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16187) : (e = e.X6n, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingRefreshQuestView, !1, e)))
        })
    }
    static RequestFishingEntrustAccept(e, o, r)
    {
        var i = Protocol_1.Aki.Protocol.zv_.create();
        i.X6n = e;
        i.jc_ = o, Net_1.Net.Call(28651, i; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18952) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingRefreshQuestView, !0), r?.()))
        })
    }
    static RequestFishingTechLevelUp(r)
    {
        var e = Protocol_1.Aki.Protocol.mv_.create();
        e.b5n = r, Net_1.Net.Call(18947, e; e =>
        {
            var o;
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24459) : (e = ConfigManager_1.ConfigManager.FishingConfig.GetFishingTechById(r), (o = ModelManager_1.ModelManager.FishingModel.GetTechNodeCurrentLevel(r)) && e && (o = {
                Title: "FishingTechLevelUpSuccessTitle",
                TextList: [
                {
                    TextId: (o = ConfigManager_1.ConfigManager.FishingConfig.GetFishingTechEffectById(e.Effect[o - 1])).Desc,
                    Params: o.ShowParams
                }]
            }, UiManager_1.UiManager.OpenView("FishingTechLevelUpSuccessView", o), FishingController.PlayRoleTechAudio(e.Type))))
        })
    }
    static async RequestFishingPointInfo(e, o)
    {
        var r = Protocol_1.Aki.Protocol.oy_.create();
        o = (r.s5n = o, await Net_1.Net.CallAsync(22194, r));
        o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 19378) : o.ub_ && ModelManager_1.ModelManager.FishingModel.RefreshFishingPointData(e, o.ub_))
    }
    static RequestFishingShipSkinChange(o)
    {
        var e = Protocol_1.Aki.Protocol.iy_.create();
        e.Z7n = o;
        e.sZl = ModelManager_1.ModelManager.FishingModel.DockId, Net_1.Net.Call(17127, e; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21884) : (ModelManager_1.ModelManager.FishingModel.CurrentShipSkin = o, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FishingShipSkinChangeSuccess)))
        })
    }
    static ShowExitFishingViewConfirm(e)
    {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(236);
        o.FunctionMap.set(2, e);
        o.HasToggle = !0;
        o.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Fishing_LoginRepeat");
        o.SetToggleFunction(this.zYl), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    static ShowConfirmBoxAndRequestFishingExit(o)
    {
        var e = () =>
        {
            ControllerHolder_1.ControllerHolder.FishingController.RequestFishingExit(e =>
            {
                ModelManager_1.ModelManager.FishingQteModel.GameInfo?.SetGameStage(7), o?.(e)
            })
        };
        0 < ModelManager_1.ModelManager.DockyardModel.GetWareHouseDataSize() && ModelManager_1.ModelManager.DockyardModel.IsNeedShowExitConfirmBox ? ControllerHolder_1.ControllerHolder.FishingController.ShowExitFishingViewConfirm(e) : e()
    }
    static RequestFishingExit(o)
    {
        var e = Protocol_1.Aki.Protocol.Zv_.create();
        Net_1.Net.Call(16269, e; e =>
        {
            o?.(!!e)
        })
    }
    static IsInFishingShip()
    {
        return ModelManager_1.ModelManager.FishingModel.GetShipData().IsShipDriving()
    }
    static ConfirmToTeleportToPort(e)
    {
        var o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(253);
        o.FunctionMap.set(2, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
    }
    static TeleportToPortPosition(e)
    {
        var o;
        e = ConfigManager_1.ConfigManager.FishingConfig.GetFishingPortConfig(e);
        e && (e = ConfigManager_1.ConfigManager.FishingConfig.GetFishingPortPosition(e.AshorePoint)) && ((ModelManager_1.ModelManager.FishingModel.GetShipData().GetEntityHandle()?.Entity?.GetComponent(256))?.TryLeaveAtOnce(Global_1.Global.BaseCharacter.CharacterActorComponent.Entity, 1, "FishingController.TeleportToPortPosition"); o = e.Position; o = Vector_1.Vector.Create(o[0], o[1], o[2]); e = e.Rotation; e = Rotator_1.Rotator.Create(e[1], e[2], e[0]), ControllerHolder_1.ControllerHolder.TeleportController.TeleportToPositionNoLoading(o.ToUeVector(), e.ToUeRotator(), "FishingController"))
    }
    static RequestFishingHandIn(r)
    {
        var e = Protocol_1.Aki.Protocol.hy_.create();
        e.s5n = r.InteractId;
        e.ZYl = r.LeftDataList;
        e.ezl = r.RightDataList;
        e.tzl = r.RemoveIncId ?? 0;
        e.kr_ = r.ActionIncId, Net_1.Net.Call(17299, e; e =>
        {
            var o;
            e && ((o = e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) || ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18677), r.Callback?.(o, e.mb_))
        })
    }
    static CheckFishingSkillCanBegin(e)
    {
        switch (e)
        {
            case 1:
                return this.$8_() ? 0 : 1;
            case 2:
                return this.$8_() ? ModelManager_1.ModelManager.FishingModel.GetTempFishingPointNum() >= ModelManager_1.ModelManager.FishingModel.GetTempFishingPointLimit() ? 3 : 0 : 1;
            default:
                return 0
        }
    }
    static ShowFishingSkillTips(e, o)
    {
        switch (o)
        {
            case 2:
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_IN_CD);
                break;
            case 1:
                1 === e ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_BOMB_NOT_ENOUGH) : 2 === e && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_BAIT_NOT_ENOUGH);
                break;
            case 3:
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_BAIT_LIMIT)
        }
    }
    static BeginFishingSkill(e)
    {
        switch (e)
        {
            case 0:
                ControllerHolder_1.ControllerHolder.FishingController.E2_();
                break;
            case 1:
                ControllerHolder_1.ControllerHolder.FishingController.I2_();
                break;
            case 2:
                ControllerHolder_1.ControllerHolder.FishingController.T2_()
        }
    }
    static E2_()
    {
        var e = new Protocol_1.Aki.Protocol.my_;
        Net_1.Net.Call(18398, e, () =>
        {})
    }
    static I2_()
    {
        var e;
        o = this.GetFishingSkillCostId();
        o <= 0 || ((e = new Protocol_1.Aki.Protocol._y_).L8n = o, Net_1.Net.Call(23767, e; e =>
        {
            if (e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
            {
                ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_BOMB_SUCCESS);
                var o = [];
                for (const i of e.bMs)
                {
                    var r = new DockyardItemBlockOriginalData_1.DockyardItemBlockOriginalData(i);
                    o.push(r)
                }
                FishingQteController_1.FishingQteController.OpenFishingSuccessView(o)
            }
        }))
    }
    static T2_()
    {
        var e;
        o = this.GetFishingSkillCostId();
        o <= 0 || ((e = new Protocol_1.Aki.Protocol.uy_).L8n = o, Net_1.Net.Call(28647, e; e =>
        {
            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(FishingDefine_1.FISHING_SKILL_BAIT_SUCCESS)
        }))
    }
    static $8_()
    {
        var e = this.GetFishingSkillCostId();
        return !(e <= 0) && 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    static GetFishingSkillCostId()
    {
        var e = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
        e = ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.get(e);
        return !e || (e = e.Cost).size <= 0 ? 0 : e.keys().next().value
    }
    static FishingTeleportToBoat()
    {
        ModelManager_1.ModelManager.TeleportModel.AllowTeleportByUi ? TeleportMisc_1.TeleportMisc.ShowTeleportConfirmBox(() =>
        {
            this.h5_()
        }) || this.h5_() : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrialRoleTransmitLimit")
    }
    static h5_()
    {
        ModelManager_1.ModelManager.GameModeModel.IsTeleport = !0;
        var e = new Protocol_1.Aki.Protocol.l6_;
        Net_1.Net.Call(23911, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21519);
            ModelManager_1.ModelManager.GameModeModel.IsTeleport = !1
        })
    }
    static PlayRoleTechAudio(e)
    {
        this.StopRoleTechAudio();
        var o;
        r = Math.ceil(Math.random() * FishingDefine_1.FISHING_TECH_AUDIO_SIZE);
        let i = "";
        4 === e ? (o = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); i = 0 === o ? FishingDefine_1.FISHING_FEMALE_TECH_AUDIO : FishingDefine_1.FISHING_MALE_TECH_AUDIO) : 5 === e && (i = FishingDefine_1.FISHING_PHOEBE_TECH_AUDIO), "" !== i && (i += r; this.S8_ = i, AudioSystem_1.AudioSystem.PostEvent(i))
    }
    static StopRoleTechAudio()
    {
        StringUtils_1.StringUtils.IsEmpty(this.S8_) || (AudioSystem_1.AudioSystem.ExecuteAction(this.S8_, 0); this.S8_ = "")
    }
    static HideEffectInWorld()
    {
        for (const e of FishingDefine_1.fishingEffectList) ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.DisableByKey(4)
    }
    static ShowEffectInWorld()
    {
        for (const e of FishingDefine_1.fishingEffectList) ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)?.Entity?.EnableByKey(4)
    }
}
exports.FishingController = FishingController, (_a = FishingController).$N_ = () =>
{
    var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(100081);
    return e || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_NotOpenFunction"), e
};
FishingController.WN_ = () =>
{
    var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10079);
    return e || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_NotOpenFunction"), e
};
FishingController.QN_ = () =>
{
    var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10078);
    return e || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_NotOpenFunction"), e
};
FishingController.KN_ = () =>
{
    var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10076);
    return e || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Fishing_NotOpenFunction"), e
};
FishingController.FishingInputHandler = e =>
{
    switch (e)
    {
        case InputMappingsDefine_1.actionMappings.切换角色1:
            _a.OpenDockyardView();
            break;
        case InputMappingsDefine_1.actionMappings.切换角色2:
            _a.OpenFishingQuestView();
            break;
        case InputMappingsDefine_1.actionMappings.切换角色3:
            _a.OpenFishingTechRootView();
            break;
        case InputMappingsDefine_1.actionMappings.切换角色4:
            _a.OpenFishingHandBookView()
    }
};
FishingController.w4_ = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Fishing", 10, "幽灵船玩法状态通知", ["是否开启", e.V2_]), e.V2_ ? UiManager_1.UiManager.OpenView("FishingWarningTips") : UiManager_1.UiManager.CloseView("FishingWarningTips")
};
FishingController.Hx_ = n =>
{
    const a = n?.l8n;
    a ? TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        var e = ModelManager_1.ModelManager.FishingModel.GetShipData();
        e = ((e.GetEntityHandle()?.Entity?.GetComponent(320))?.ExecuteRevive(), e.IsShipDriving());
        o = new UE.VectorDouble(a.X, a.Y, a.Z);
        r = Rotator_1.Rotator.Create(n._8n?.Pitch ?? 0, n._8n?.Yaw ?? 0, n._8n?.Roll ?? 0);
        i = new Protocol_1.Aki.Protocol.t4s;
        t = (i.p5n = Protocol_1.Aki.Protocol.p5n.Proto_CenterText, new Protocol_1.Aki.Protocol.M4s);
        t.v5n = "剧情_V2.1航海活动主线";
        t.M5n = 20;
        t.S5n = 1;
        i.E5n = t, e ? ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
        {
            ClientReason: "FishingBoatDie",
            TargetPosition: o,
            TargetRotation: r,
            ServerReason: Protocol_1.Aki.Protocol.v4s.Xvs,
            Option: i
        }) : ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer(
        {
            ClientReason: "FishingBoatDie",
            TargetPosition: o,
            TargetRotation: r,
            ServerReason: Protocol_1.Aki.Protocol.v4s.Xvs,
            Option: i
        })
    }, FISHING_SHIP_DEAD_TIME) : Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 49, "捕鱼船死亡时目标位置错误")
};
FishingController.JYl = (e, o) =>
{
    10073 === e && o && (e = Protocol_1.Aki.Protocol.k0_.create(), Net_1.Net.Call(18438, e; e =>
    {
        e && (ModelManager_1.ModelManager.DockyardModel.SetFishingShipData(e.TT_.RT_); ModelManager_1.ModelManager.FishingQuestModel.CurrentTraceEntrust = e.TT_.LT_, ModelManager_1.ModelManager.FishingQuestModel.TraceEntrust(); ModelManager_1.ModelManager.FishingModel.RoleTalkIds = e.TT_.UT_; ModelManager_1.ModelManager.FishingModel.UnlockPort = e.TT_.BT_; ModelManager_1.ModelManager.FishingModel.CurrentShipSkin = e.TT_.RT_.Z7n; ModelManager_1.ModelManager.FishingModel.UnlockShipSkin = e.TT_.Nws, ModelManager_1.ModelManager.FishingQuestModel.UpdateEntrusts(e.TT_.bT_), ModelManager_1.ModelManager.FishingModel.GetShipData().RefreshData(e.TT_.RT_), ModelManager_1.ModelManager.FishingModel.SetFishingTechData(e.TT_.wT_), ModelManager_1.ModelManager.FishingModel.SetCageDataMapFromServer(e.TT_.PT_), ModelManager_1.ModelManager.FishingModel.SetInteractData(e.TT_.DT_), ModelManager_1.ModelManager.FishingModel.SetAllFishingPointData(e.TT_.xT_), ModelManager_1.ModelManager.FishingModel.SetHandBookData(e.TT_.AT_); ModelManager_1.ModelManager.FishingQuestModel.EntrustRefreshCostRatio = e.TT_.y$_, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshTempFishingPointNum))
    }))
};
FishingController.u1_ = (e, o, r) =>
{
    e.s5n === ModelManager_1.ModelManager.FishingModel.FishingReputationItemId && (e = new FishingLevelUpData_1.FishingLevelUpData(r, o), ModelManager_1.ModelManager.FishingModel.SetFishingLevelUpInfo(e), UiManager_1.UiManager.OpenView("FishingLevelUpTips", e))
};
FishingController.v7t = e =>
{
    "DockyardWareHouseView" !== e && "CommonRewardView" !== e || (e = ModelManager_1.ModelManager.FishingModel.GetFishingLevelUpInfo()) && e.IsLevelUp() && _a.dQ_()
};
FishingController.mQ_ = () => !!UiManager_1.UiManager.IsViewOpen("BattleView") || !!UiManager_1.UiManager.IsViewOpen("FishingQuestView") && ModelManager_1.ModelManager.FishingModel.IsInDock;
FishingController.zYl = e =>
{
    ModelManager_1.ModelManager.DockyardModel.IsNeedShowExitConfirmBox = !e
};
FishingController.S8_ = "";
//# sourceMappingURL=FishingController.js.map
