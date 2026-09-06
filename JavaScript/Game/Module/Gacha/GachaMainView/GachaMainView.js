"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaMainView = void 0;
const UE = require("ue");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
Queue_1 = require("../../../../Core/Container/Queue");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
CommonTextItem_1 = require("../../Common/Button/CommonTextItem");
ConfirmBoxController_1 = require("../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
CdnServerDebugConfig_1 = require("../../Debug/CdnServerDebugConfig");
GachaAccumulateTipsItem_1 = require("../../GachaAccumulate/Views/GachaAccumulateTipsItem");
CommonExchangeData_1 = require("../../ItemExchange/View/CommonExchangeData");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
RoleController_1 = require("../../RoleUi/RoleController");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
WeaponTrialData_1 = require("../../Weapon/Data/WeaponTrialData");
GachaController_1 = require("../GachaController");
GachaDefine_1 = require("../GachaDefine");
CommonRoleGachaPoolItem_1 = require("./CommonRoleGachaPoolItem");
GachaButton_1 = require("./GachaButton");
GachaDiscountTagItem_1 = require("./GachaDiscountTagItem");
GachaDiscountTimesItem_1 = require("./GachaDiscountTimesItem");
GachaSmallItemGrid_1 = require("./GachaSmallItemGrid");
GachaTagItem_1 = require("./GachaTagItem");
SpineRoleGachaPoolItem_1 = require("./SpineRoleGachaPoolItem");
UpRoleGachaPoolItem_1 = require("./UpRoleGachaPoolItem");
UpWeaponGachaPoolItem_1 = require("./UpWeaponGachaPoolItem");
class OperationParam
{
    constructor(e, i)
    {
        this.OperationType = e;
        this.Param = i
    }
}
class GachaMainView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Eqp = void 0;
        this.ljt = new Map;
        this.Lwl = new Map;
        this._jt = void 0;
        this.ujt = void 0;
        this.cjt = void 0;
        this.mjt = void 0;
        this.lqe = void 0;
        this.djt = void 0;
        this.Cjt = void 0;
        this.KOm = void 0;
        this.k5v = void 0;
        this.G5v = void 0;
        this.bZ0 = [];
        this.gjt = void 0;
        this.Dvt = !1;
        this._Ma = 0;
        this.TDe = void 0;
        this.M9p = void 0;
        this.fjt = new Queue_1.Queue;
        this.pjt = !1;
        this.E9p = () =>
        {
            var e = this.vjt;
            e && 0 !== (e = e.GetPoolEndTimeByPoolInfo(this.Mjt)) && (e = e - TimeUtil_1.TimeUtil.GetServerTime(); e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat9(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "Text_GachaRemainingTime_Text", e.CountDownText))
        };
        this.E5e = e =>
        {
            "ListAni" === e && this.GetUiInturnAnimController(30).Play()
        };
        this._Mo = () =>
        {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(68);
            e.FunctionMap.set(0, () =>
            {
                GachaController_1.GachaController.GachaInfoRequest(!1)
            }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e)
        };
        this.dpt = () =>
        {
            var e;
            this.vjt ? 0 === this.vjt.UsePoolId ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("SelfGacha_NoDetail_Tips") : (UiManager_1.UiManager.OpenView("GachaPoolDetailView"; this.vjt.GetPoolInfo(this.vjt.UsePoolId)), (e = new LogReportDefine_1.OnClickGachaOperationLogEvent).i_gacha_id = this.vjt.Id; e.i_operation_type = 3, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 35, "OnHelpBtnClick CurGachaInfo is null")
        };
        this.Sjt = () =>
        {
            var e = ConfigManager_1.ConfigManager.CommonConfig.GetGachaJumpShopTabId();
            e = (ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewWithTab(4, e), new LogReportDefine_1.OnClickGachaOperationLogEvent);
            e.i_gacha_id = this.vjt.Id;
            e.i_operation_type = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e)
        };
        this.yjt = () =>
        {
            var e, i, t;
            a = new LogReportDefine_1.GachaRecordClickLogEvent;
            a = (ControllerHolder_1.ControllerHolder.LogReportController.LogReport(a); this.vjt);
            a && (a = this.vjt.GroupId; e = ModelManager_1.ModelManager.GachaModel.GetGachaRecordUrlPrefix(); i = ModelManager_1.ModelManager.GachaModel.GetServerArea(); t = ModelManager_1.ModelManager.KuroSdkModel.GetPlatformStr(); a = "{0}/aki/gacha/index.html#/record?" + `svr_id={1}&player_id=${ModelManager_1.ModelManager.PlayerInfoModel.GetId()?.toString()}&lang=${LanguageSystem_1.LanguageSystem.PackageLanguage}&gacha_id=${this.vjt?.Id}&gacha_type=${a.toString()}&svr_area=${i}&record_id=` + ModelManager_1.ModelManager.GachaModel.RecordId + "&resources_id=" + this.vjt?.ResourcesId + "&platform=" + t; i = CdnServerDebugConfig_1.CdnServerDebugConfig.Singleton.TryGetGachaRecordDebugUrl(a, e, ModelManager_1.ModelManager.LoginModel.GetServerId()), ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk() ? ControllerHolder_1.ControllerHolder.KuroSdkController.OpenWebView("", i, !0, !0) : ModelManager_1.ModelManager.MailModel.OpenWebBrowser(i), (t = new LogReportDefine_1.OnClickGachaOperationLogEvent).i_gacha_id = this.vjt.Id; t.i_operation_type = 4, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t))
        };
        this.B6e = () =>
        {
            this.CloseMe()
        };
        this.Ijt = () =>
        {
            var e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(this.Ejt);
            if (e)
            {
                var e = e.Type;
                i = this.Mjt.PreviewIdList;
                if (ConfigManager_1.ConfigManager.GachaConfig.GetGachaRolePreviewTypeList().includes(e))
                {
                    var t = [];
                    for (const h of i)
                    {
                        var a = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(h);
                        t.push(a.TrialId)
                    }
                    RoleController_1.RoleController.OpenRoleMainView(1, 0, t)
                }
                else if (ConfigManager_1.ConfigManager.GachaConfig.GetGachaWeaponPreviewTypeList().includes(e))
                {
                    var s = [];
                    for (const n of i)
                    {
                        var r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(n);
                        o = new WeaponTrialData_1.WeaponTrialData;
                        o.SetTrialId(r.TrialId), s.push(o)
                    }
                    e = {
                        WeaponDataList: s,
                        SelectedIndex: 0
                    };
                    UiManager_1.UiManager.OpenView("WeaponPreviewView", e)
                }
                i = new LogReportDefine_1.OnClickGachaOperationLogEvent;
                i.i_gacha_id = this.vjt.Id;
                i.i_operation_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
            }
        };
        this.Tjt = () =>
        {
            var e = this.vjt;
            e && (GachaController_1.GachaController.OpenGachaSelectionView(e); this.fjm())
        };
        this.RefreshLeftTime = () =>
        {
            var e = this.vjt;
            e && 0 !== (e = e.GetPoolEndTimeByPoolInfo(this.Mjt)) && ((e = e - TimeUtil_1.TimeUtil.GetServerTime()) <= 0 ? GachaController_1.GachaController.GachaInfoRequest(!1) : (e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat9(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "Text_GachaRemainingTime_Text", e.CountDownText), 0 < (e = e.RemainingTime) && (e = e; this.TDe = TimerSystem_1.RealTimeTimerSystem.Delay(this.RefreshLeftTime, 1e3 * e, void 0, "GachaMainView.RefreshLeftTime", !1))))
        };
        this.zHt = () =>
        {
            this.Ljt();
            this.jjt()
        };
        this.Djt = () =>
        {
            var e;
            this.Rjt ? (e = new OperationParam(1); this.fjt.Push(e)) : (this.Ujt(); this.Ajt(!1).finally(() =>
            {
                this.Jft()
            }))
        };
        this.Pjt = () =>
        {
            var e, i, t, a;
            s = this._jt.GetGenericLayout().GetSelectedGridIndex();
            !this.ujt || s < 0 || s >= this.ujt.length || (e = this.ujt[s]; i = this._jt?.GetScrollItemByIndex(s), e && i && (t = (a = e.GachaInfo).UsePoolId; a = a.GetPoolInfo(t)) && (e.PoolInfo = a, i.Refresh(e, !0, s); this.Djt(); this.xjt()))
        };
        this.Iqp = e =>
        {
            this.Tqp(!1);
            var i = this._jt?.GetScrollItemList();
            if (i)
                for (const t of i) t.RefreshRedDot()
        };
        this.wjt = () =>
        {
            var e = new GachaTagItem_1.GachaTagItem;
            return e.SelectCallback = this.Bjt;
            e.CanExecuteChange = this.Bpt, e
        };
        this.bjt = () =>
        {
            return new CommonTextItem_1.CommonTextItem
        };
        this.qjt = () =>
        {
            return new GachaSmallItemGrid_1.GachaSmallItemGrid
        };
        this.Bjt = e =>
        {
            var i;
            this.Rjt ? (i = new OperationParam(2, e); this.fjt.Push(i)) : (this.Ujt(); this.Gjt(e).finally(() =>
            {
                this.Jft()
            }))
        };
        this.Gjt = async e =>
        {
            var i = this._jt.GetGenericLayout().GetSelectedGridIndex();
            t = (this._jt.GetGenericLayout().SelectGridProxy(e), ModelManager_1.ModelManager.GachaModel.RecordGachaInfo(this.vjt));
            t = (t && this._jt.GetScrollItemByIndex(e)?.RefreshRedDot(), await this.Ajt(), 0 <= i && this.xjt(); this._jt?.GetScrollItemByIndex(e));
            t && this._jt.LateScrollTo(t.GetRootItem())
        };
        this.Bpt = e => e !== this._jt?.GetGenericLayout()?.GetSelectedGridIndex();
        this.Njt = () =>
        {
            var e = this.vjt?.ItemId;
            !e || e <= 0 || !(e = ConfigManager_1.ConfigManager.GachaConfig.GetShopIdByGachaItemId(e)) || e <= 0 || ControllerHolder_1.ControllerHolder.PayShopController.OpenExchangePopView(e)
        };
        this.ffd = () =>
        {
            ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewToRecharge()
        };
        this.Ojt = () =>
        {
            var e = ConfigManager_1.ConfigManager.GachaConfig.SecondCurrency();
            const s = new CommonExchangeData_1.CommonExchangeData;
            s.InitByItemId(e);
            s.ConfirmNoClose = !0;
            s.ConfirmCallBack = (e, i) =>
            {
                var t;
                a = ModelManager_1.ModelManager.ItemExchangeModel.CalculateConsume(e, 0, i);
                a && i ? (t = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(s.GetSrcItemId()), (a = a.ConsumeCount - t) <= 0 ? (ControllerHolder_1.ControllerHolder.ItemExchangeController.ItemExchangeRequest(e, i), UiManager_1.UiManager.CloseView("CommonExchangeView")) : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(60)).SetTextArgs(a.toString(); s.GetSrcName()), t.FunctionMap.set(2, () =>
                {
                    UiManager_1.UiManager.CloseView("CommonExchangeView"), ControllerHolder_1.ControllerHolder.PayShopController.OpenPayShopViewToRecharge()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))) : UiManager_1.UiManager.CloseView("CommonExchangeView")
            }, ControllerHolder_1.ControllerHolder.ItemExchangeController.OpenExchangeViewByData(s)
        }
    }
    static async kjt(e, i)
    {
        let t = void 0;
        switch (i)
        {
            case 1:
                await (t = new CommonRoleGachaPoolItem_1.CommonRoleGachaPoolItem(i)).CreateThenShowByResourceIdAsync("UiItem_NewPlayerGachaPool", e);
                break;
            case 4:
                await (t = new CommonRoleGachaPoolItem_1.CommonRoleGachaPoolItem(i)).CreateThenShowByResourceIdAsync("UiItem_BaseGachaPool", e);
                break;
            case 2:
            case 7:
            case 9:
            case 11:
            case 13:
                await (t = new UpRoleGachaPoolItem_1.UpRoleGachaPoolItem(i)).CreateThenShowByResourceIdAsync("UiItem_RoleUpGachaPool", e);
                break;
            case 5:
            case 3:
            case 8:
            case 10:
            case 12:
            case 14:
                await (t = new UpWeaponGachaPoolItem_1.UpWeaponGachaPoolItem(i)).CreateThenShowByResourceIdAsync("UiItem_WeaponGachaPool", e);
                break;
            case 6:
                await (t = new UpRoleGachaPoolItem_1.UpRoleGachaPoolItem(i)).CreateThenShowByResourceIdAsync("UiItem_LuckdrawPixF", e)
        }
        return t
    }
    static async Uwl(e, i, t)
    {
        t = new SpineRoleGachaPoolItem_1.SpineRoleGachaPoolItem(t);
        return await t.CreateThenShowByResourceIdAsync(i, e), t
    }
    get vjt()
    {
        return this.Fjt.GachaInfo
    }
    get Ejt()
    {
        return this.Fjt.PoolInfo.Id
    }
    get Mjt()
    {
        return this.Fjt.PoolInfo
    }
    get Fjt()
    {
        var e = this._jt.GetGenericLayout().GetSelectedGridIndex();
        if (!(!this.ujt || e < 0 || e >= this.ujt.length)) return this.ujt[e]
    }
    get Rjt()
    {
        return this.pjt
    }
    Ujt()
    {
        this.pjt = !0
    }
    Jft()
    {
        if (this.pjt = !1, 0 !== this.fjt.Size)
        {
            var e = this.fjt.Pop();
            if (e) switch (e.OperationType)
            {
                case 0:
                    this.Ljt();
                    break;
                case 1:
                    this.Djt();
                    break;
                case 2:
                    this.Bjt(e?.Param)
            }
        }
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ItemExChangeResponse; this.Djt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGachaMainView; this.zHt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GachaPoolSelectResponse; this.Pjt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CrossDay; this._Mo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GachaNewNotify; this._Mo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam; this.E5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GachaAccumulateRewardClaimed; this.Iqp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ItemExChangeResponse; this.Djt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGachaMainView; this.zHt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GachaPoolSelectResponse; this.Pjt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CrossDay; this._Mo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GachaNewNotify; this._Mo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam; this.E5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GachaAccumulateRewardClaimed; this.Iqp)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIText], [14, UE.UIVerticalLayout], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIHorizontalLayout], [18, UE.UIButtonComponent], [19, UE.UITexture], [20, UE.UITexture], [21, UE.UITexture], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIText], [25, UE.UIItem], [26, UE.UIText], [27, UE.UIText], [28, UE.UIText], [29, UE.UIScrollViewWithScrollbarComponent], [30, UE.UIInturnAnimController], [31, UE.UIItem], [32, UE.UIItem], [33, UE.UIItem], [34, UE.UIItem]];
        this.BtnBindInfo = [[3;
this.dpt], [1;
this.Sjt], [4;
this.yjt], [2;
this.Ijt], [18;
this.Tjt]]
    }
    OnStart()
    {
        this.M9p = TimerSystem_1.TimerSystem.Forever(this.E9p, 1e3);
        this.GetItem(33)?.SetUIActive(!1)
    }
    async OnBeforeStartAsync()
    {
        this.Dvt = !0;
        this.mjt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(17); this.qjt);
        this.djt = new GachaButton_1.GachaButton(GachaDefine_1.GACHA_ONE);
        this.Cjt = new GachaButton_1.GachaButton(GachaDefine_1.GACHA_TEN), await Promise.all([this.djt.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.Cjt.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())]);
        this.KOm = new ButtonItem_1.ButtonItem(this.GetItem(23));
        this.KOm.SetFunction(this.Tjt);
        var e = this.GetItem(34);
        this.k5v = new GachaDiscountTagItem_1.GachaDiscountTagItem;
        this.G5v = new GachaDiscountTagItem_1.GachaDiscountTagItem, await Promise.all([this.k5v.CreateThenShowByResourceIdAsync("UiItem_LuckdrawTagA", e);
this.G5v.CreateThenShowByResourceIdAsync("UiItem_LuckdrawTagB", e)]);
        this.k5v.SetUiActive(!1);
        this.G5v.SetUiActive(!1);
        e.SetUIActive(!1);
        this.cjt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(14); this.bjt);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.B6e);
        this._jt = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8); this.wjt), await this.Vjt();
        this._Ma = Time_1.Time.ServerTimeStamp
    }
    OnBeforeShow()
    {
        var e;
        this.Dvt || GachaController_1.GachaController.GachaInfoRequest(!1);
        this.Dvt = !1, ModelManager_1.ModelManager.GachaModel?.IsCacheShowNewNotify && (ModelManager_1.ModelManager.GachaModel.IsCacheShowNewNotify = !1; e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(68), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(e));
        this.gjt?.PlayStartSeq()
    }
    OnTick(e)
    {
        Time_1.Time.ServerTimeStamp - this._Ma >= 5 * CommonDefine_1.SECOND_PER_MINUTE * CommonDefine_1.MILLIONSECOND_PER_SECOND && (this._Ma = Time_1.Time.ServerTimeStamp, GachaController_1.GachaController.GachaInfoRequest(!1))
    }
    async Ajt(e = !0)
    {
        UiLayer_1.UiLayer.SetShowMaskLayer("GachaMainViewRefresh", !0), await this.ITt(), await this.Tqp(e);
        e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(this.Ejt);
        StringUtils_1.StringUtils.IsBlank(e.SpinePrefabResource) ? await this.Hjt() : await this.Awl(e.SpinePrefabResource);
        this.jjt();
        this.Wjt();
        this.Kjt();
        this.I9p(), UiLayer_1.UiLayer.SetShowMaskLayer("GachaMainViewRefresh", !1)
    }
    async ITt()
    {
        var e;
        this.vjt && (await this.lqe.SetCurrencyItemList([ConfigManager_1.ConfigManager.GachaConfig.PrimaryCurrency(), ConfigManager_1.ConfigManager.GachaConfig.SecondCurrency();
this.vjt.ItemId]); e = this.lqe.GetCurrencyItemList()) && (e[0]?.SetButtonFunction(this.ffd), e[1]?.SetButtonFunction(this.Ojt), (e = e[2]).SetButtonFunction(this.Njt); e.SetButtonActive(!0))
    }
    async Tqp(e = !0)
    {
        var i;
        this.Eqp?.SetActive(!1);
        this.vjt && 0 !== (i = this.vjt.GachaAccumulateId) && (void 0 === this.Eqp && (this.Eqp = new GachaAccumulateTipsItem_1.GachaAccumulateTipsItem, await this.Eqp.CreateByActorAsync(this.GetItem(31).GetOwner())), await this.Eqp.RefreshView(i, e); this.Eqp.SetActive(!0))
    }
    I9p()
    {
        var e = this.vjt.GachaAccumulateId;
        0 !== e && ModelManager_1.ModelManager.GachaAccumulateModel.IfGachaAccumulateNeedAutoOpenTips(e) && (UiManager_1.UiManager.OpenView("GachaAccumulateBonusView", e), ModelManager_1.ModelManager.GachaAccumulateModel.SaveGachaAccumulateAutoOpenTips(e))
    }
    jjt()
    {
        var e, i, t;
        this.Fjt && (e = (i = ModelManager_1.ModelManager.GachaModel.GetEffectiveGachaButtons(this.vjt)).find(e => e.Times === this.djt.Times); i = i.find(e => e.Times === this.Cjt.Times); t = 0 !== this.vjt.UsePoolId; this.djt.GetRootItem().SetUIActive(!!e && t); this.Cjt.GetRootItem().SetUIActive(!!i && t), e && this.djt.Refresh(this.Fjt, e), i && this.Cjt.Refresh(this.Fjt, i); t = 0 === this.vjt?.UsePoolId; this.KOm?.SetActive(t); this.q5v(t); e = (5 === this.Mjt?.UiType && !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenCommonWeaponSelect, !1)) ?? !1; this.KOm?.SetRedDotVisible(t && e); i = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(this.Ejt)) && (t = i.Type) && (e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewTypeConfig(t)) && (i = e.GachaButtonTip; t = StringUtils_1.StringUtils.IsBlank(i); this.GetText(24).SetUIActive(!t), t || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(24), i); this.PZ0())
    }
    q5v(e)
    {
        var i = this.GetItem(34);
        e = e ? ModelManager_1.ModelManager.GachaModel.GetSelectPoolButtonTag(this.vjt) : void 0;
        e ? (i.SetUIActive(!0); 0 === e.Kind ? (this.k5v.SetUiActive(!1); this.G5v.SetUiActive(!0); this.G5v.SetContent(e.Text)) : (this.G5v.SetUiActive(!1); this.k5v.SetUiActive(!0); 1 === e.Kind ? this.k5v.SetLocalText("SaleTag_1") : this.k5v.SetLocalText("SaleTag_2", e.DiscountPct))) : (this.k5v.SetUiActive(!1); this.G5v.SetUiActive(!1); i.SetUIActive(!1))
    }
    async PZ0()
    {
        var e = this.GetItem(32);
        if (e)
        {
            var i = this.vjt?.GachaDiscountInfos ?? [];
            t = this.vjt?.IsShowProgress ?? !1;
            a = 0 < i.length && t;
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[卡池折扣] 进度列表刷新", ["卡池Id";
this.vjt?.Id ?? 0], ["档位数", i.length], ["展示进度", t]); e.SetUIActive(a), a)
            {
                await this.AZ0(i.length);
                for (let e = 0; e < this.bZ0.length; e++)
                {
                    var s = this.bZ0[e];
                    e < i.length ? (s.GetRootItem().SetUIActive(!0), s.Refresh(i[e])) : s.GetRootItem().SetUIActive(!1)
                }
            }
            else
                for (const r of this.bZ0) r.GetRootItem().SetUIActive(!1)
        }
    }
    async AZ0(i)
    {
        var t = this.GetItem(33);
        a = this.GetItem(32);
        if (t && a)
        {
            var s = [];
            r = [];
            for (let e = this.bZ0.length; e < i; e++)
            {
                var o = LguiUtil_1.LguiUtil.CopyItem(t, a);
                h = (o.SetUIActive(!0), new GachaDiscountTimesItem_1.GachaDiscountTimesItem);
                s.push(h), r.push(h.CreateThenShowByActorAsync(o.GetOwner()))
            }
            await Promise.all(r);
            for (const e of s) this.AddChild(e);
            this.bZ0.push(e)
        }
    }
    Kjt()
    {
        var e;
        i = [];
        t = ModelManager_1.ModelManager.GachaModel.TodayResultCount;
        0 <= t && (e = CommonParamById_1.configCommonParamById.GetIntConfig("gacha_daily_total_limit_times"); t = new LguiUtil_1.TableTextArgNew(GachaDefine_1.TOTAL_REST_COUNT, t, e), i.push(t)), 0 < this.vjt.DailyLimitTimes && (e = this.vjt.DailyLimitTimes; t = this.vjt.TodayTimes; t = new LguiUtil_1.TableTextArgNew(GachaDefine_1.POOL_TODAY_REST_COUNT, e - t, e), i.push(t)), 0 < this.vjt.TotalLimitTimes && (e = this.vjt.TotalLimitTimes; t = this.vjt.TotalTimes; t = new LguiUtil_1.TableTextArgNew(GachaDefine_1.POOL_TOTAL_REST_COUNT, e - t, e), i.push(t));
        this.cjt.RefreshByData(i)
    }
    fjm()
    {
        var e;
        5 === this.Mjt?.UiType && !(LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenCommonWeaponSelect, !1) ?? !1) && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FirstOpenCommonWeaponSelect, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOpenCommonWeaponSelect); this.jjt(); e = this._jt.GetGenericLayout().GetSelectedGridIndex(); e = this._jt?.GetScrollItemByIndex(e)) && e.RefreshRedDot()
    }
    async Hjt()
    {
        var e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewType(this.Ejt);
        let i = this.ljt.get(e);
        if (!i)
        {
            if (!(i = await GachaMainView.kjt(this.GetItem(7), e))) return;
            this.ljt.set(e, i)
        }
        this.gjt !== i && (this.gjt?.SetActive(!1), (this.gjt = i).SetActive(!0)), i.Update(this.Fjt)
    }
    async Awl(e)
    {
        var i = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewType(this.Ejt);
        let t = this.Lwl.get(this.Ejt);
        if (!t)
        {
            if (!(t = await GachaMainView.Uwl(this.GetItem(7), e, i))) return;
            this.Lwl.set(this.Ejt, t)
        }
        this.gjt !== t && (this.gjt?.SetActive(!1), (this.gjt = t).SetActive(!0)), t.Update(this.Fjt)
    }
    xjt()
    {
        this.gjt?.SetActive(!0);
        this.UiViewSequence.HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence("Switch") : this.UiViewSequence.PlaySequence("Switch");
        this.gjt?.PlaySwitchSeq()
    }
    Wjt()
    {
        var e, i, t;
        a = this.vjt;
        a && this.Mjt && (e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(this.Ejt)) && (i = this.Mjt.UiType) && (t = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewTypeConfig(i)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.TypeText); t = a.GetPoolEndTimeByPoolInfo(this.Mjt); this.GetItem(11).SetUIActive(0 < t), 0 < t ? this.RefreshLeftTime() : this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe); this.TDe = void 0); t = this.Mjt.UpList; i = ModelManager_1.ModelManager.GachaModel.IsRolePool(i), t && 0 < t.length ? (this.GetItem(15)?.SetUIActive(!0); this.mjt?.RefreshByData(t); t = i ? "Text_GachaUpList1_Text" : "Text_GachaUpList2_Text", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), t)) : this.GetItem(15)?.SetUIActive(!1), (t = a.GetValidPoolList()) && 1 < t.length && 0 !== a.UsePoolId ? this.GetButton(18)?.RootUIComp.SetUIActive(!0) : this.GetButton(18)?.RootUIComp.SetUIActive(!1); this.SetTextureByPath(e.UnderBgTexturePath; this.GetTexture(19)); t = UE.Color.FromHex(this.Mjt.ThemeColor); this.GetTexture(20)?.SetColor(t), (a = this.GetTexture(21)).SetUIActive(i), i && a.SetColor(t); this.GetText(10).SetText(this.Mjt.Title); this.GetText(13).SetText(this.Mjt.Description); this.GetText(28).SetText(this.Mjt.ComplianceDetail); this.GetText(28).SetUIActive(!StringUtils_1.StringUtils.IsEmpty(this.Mjt.ComplianceDetail)); this.GetScrollViewWithScrollbar(29)?.SetScrollProgress(0))
    }
    Ljt()
    {
        var e;
        this.Rjt ? (e = new OperationParam(0); this.fjt.Push(e)) : (this.Ujt(); this.Vjt().finally(() =>
        {
            this.Jft()
        }))
    }
    async Vjt()
    {
        let e = 0;
        i = 0;
        var t = this.Fjt;
        t ? i = t.GachaInfo.Id : this.Dvt && (i = this.OpenParam);
        this.ujt = ModelManager_1.ModelManager.GachaModel.GetValidGachaList();
        this.ujt && 0 !== this.ujt.length && (0 <= (t = this.ujt.findIndex(e => e.GachaInfo.Id === i)) && t < this.ujt.length && (e = t), await this._jt.RefreshByDataAsync(this.ujt), await this.Gjt(e))
    }
    OnAfterHide()
    {
        this.TDe && (TimerSystem_1.RealTimeTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    OnBeforeDestroy()
    {
        this.M9p && (TimerSystem_1.TimerSystem.Remove(this.M9p); this.M9p = void 0);
        this.lqe?.Destroy()
    }
    SelectGachaTagById(i)
    {
        var e = this.ujt.findIndex(e => e.GachaInfo.Id === i);
        return 0 <= e && e < this.ujt.length && (this.Bjt(e), !0)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        var i = Number(e[0]);
        if (0 !== i)
        {
            var t = this.SelectGachaTagById(i);
            if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Guide", 16, "抽卡聚焦引导", ["配置Id", i]), t && this.djt) return [i = this.djt.GetRootItem(), i]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 54, "聚焦引导extraParam项配置有误", ["configParams", e])
    }
}
exports.GachaMainView = GachaMainView;
//# sourceMappingURL=GachaMainView.js.map
