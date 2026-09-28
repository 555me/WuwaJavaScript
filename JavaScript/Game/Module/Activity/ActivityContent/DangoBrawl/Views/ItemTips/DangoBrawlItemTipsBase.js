"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlItemTipsBase = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewSequence_1 = require("../../../../../../Ui/Base/UiViewSequence");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
ConfirmBoxController_1 = require("../../../../../ConfirmBox/ConfirmBoxController");
ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlCombineUtil_1 = require("../../Util/DangoBrawlCombineUtil");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
DangoBrawlItemTipsAttrItem_1 = require("./DangoBrawlItemTipsAttrItem");
DangoBrawlItemTipsDescItem_1 = require("./DangoBrawlItemTipsDescItem");
GAP_WITH_STAR = 2;
GAP_WITHOUT_STAR = 1;
ADAPTIVE_GAP_RATE = 2;
ADAPTIVE_BOTTOM_OFFSET = 300;
ADAPTIVE_TOP_OFFSET = 100;
DAMAGE_ICON_PATH = "T_DangoBrawl_TipsIconDamage";
CD_ICON_PATH = "T_DangoBrawl_TipsIconCd";
COST_ICON_PATH = "T_DangoBrawl_TipsIconCost";
OCCUPATION_GENERAL_ICON_PATH = "T_DangoBrawl_GeneralOccupation";
class DangoBrawlItemTipsBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.lLt = void 0;
        this.R0m = void 0;
        this.Gxt = void 0;
        this.fGt = void 0;
        this.iU_ = void 0;
        this.LNS = !1;
        this.AuM = 0;
        this.BNS = !1;
        this.LcM = 0;
        this.OnCombineInfoClick = void 0;
        this.s0y = Vector2D_1.Vector2D.Create();
        this.m1y = Vector_1.Vector.Create();
        this.zLg = () => new DangoBrawlItemTipsAttrItem_1.DangoBrawlItemTipsAttrItem;
        this._su = () => new DangoBrawlItemTipsDescItem_1.DangoBrawlItemTipsDescItem;
        this.Etl = () =>
        {
            this.y0M()
        };
        this.PcM = () =>
        {
            var i;
            void 0 !== this.fGt && !0 === this.RootItem?.IsValid() && (i = this.RootItem.GetHeight()) !== this.LcM && (this.LcM = i; this.c0y())
        };
        this.xNS = i =>
        {
            var t;
            this.LNS && this.fGt?.OperationMode === DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover && void 0 !== (t = this.GetScrollViewWithScrollbar(21)) && t.IsValid() && t.TriggerScrollEventManually(i)
        };
        this.bNS = () =>
        {
            this.SetUiActive(!0)
        };
        this.DNS = () =>
        {
            this.LNS || this.SetUiActive(!1)
        };
        this.a0y = () =>
        {
            void 0 === this.fGt || this.fGt.ItemId <= 0 || !DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(this.fGt.ItemId) || (void 0 === this.OnCombineInfoClick ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "ItemTips 未设置 OnCombineInfoClick，无法打开合成界面") : this.OnCombineInfoClick(this.fGt))
        };
        this.h0y = () =>
        {
            if (void 0 !== this.fGt)
            {
                const t = this.fGt.ItemUid ?? 0;
                if (!(t <= 0))
                {
                    const e = this.fGt.From === DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Bench;
                    var i;
                    (CommonParamById_1.configCommonParamById.GetIntConfig("DangoBrawlSellItemQuality") ?? 0) <= (ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(this.fGt.ItemId)?.Quality ?? 0) ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(561)).FunctionMap.set(2, () =>
                    {
                        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopSell(t, e)
                    }), ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(i)) : ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestShopSell(t, e)
                }
            }
        }
    }
    l0y(i, t, e)
    {
        var r = [];
        return 0 < i && r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(DAMAGE_ICON_PATH),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsDamage,
            AttrValue: i.toString()
        })), 0 < t && (i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCd2Second) ?? ""; t = t.toFixed(1).replace(/\.0$/, ""), r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(CD_ICON_PATH),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCd,
            AttrValue: StringUtils_1.StringUtils.Format(i, t)
        }))), 0 < e && r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(COST_ICON_PATH),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCost,
            AttrValue: e.toString()
        })), r
    }
    _0y(t)
    {
        var e = [];
        for (let i = 0; i < t.SpeEffectDesc.length; i++)
        {
            var r = i < t.SpeEffectDescParam.length ? t.SpeEffectDescParam[i] : void 0;
            e.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsDescData,
            {
                Desc: t.SpeEffectDesc[i] ?? "",
                DescParams: this.TFS(r)
            }))
        }
        return e
    }
    TFS(i)
    {
        return void 0 === i ? [] : [...i.ArrayString]
    }
    RFS(i)
    {
        return [...i.StarDescParam]
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIText], [2, UE.UIItem], [3, UE.UITexture], [4, UE.UIText], [8, UE.UIVerticalLayout], [9, UE.UIItem], [10, UE.UIVerticalLayout], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIText], [15, UE.UIButtonComponent], [16, UE.UIButtonComponent], [18, UE.UIItem], [19, UE.UIItem], [21, UE.UIScrollViewWithScrollbarComponent]];
        this.BtnBindInfo = [[15;
this.a0y], [16;
this.h0y]]
    }
    OnBeforeCreateImplement()
    {
        this.iU_ = new UiViewSequence_1.UiBehaviorLevelSequence(this);
        this.AddUiBehavior(this.iU_);
        this.iU_.AddSequenceStartEvent("Start"; this.bNS);
        this.iU_.AddSequenceFinishEvent("Close"; this.DNS)
    }
    OnStart()
    {
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(8); this.zLg; this.GetItem(9).GetOwner());
        this.Gxt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(10); this._su; this.GetItem(11).GetOwner()), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(14));
        this.GetScrollViewWithScrollbar(21).OnLateUpdate.Bind(this.PcM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange; this.Etl);
        this.GetScrollViewWithScrollbar(21)?.OnLateUpdate.Unbind();
        this.kNS(!1), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(14))
    }
    async RefreshAndShow(i)
    {
        var t = ++this.AuM;
        await this.Refresh(i);
        t === this.AuM && this.SetTipsVisible(!0)
    }
    async Refresh(t)
    {
        this.fGt = t;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(t.ItemId);
        if (void 0 !== e)
        {
            var r = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(e.Quality);
            s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemTypeConfigById(e.Type);
            n = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), s.Name), e.OccupationId);
            let i = "";
            0 < n ? (n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(n); i = n.IconTransparent, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), n.Name)) : (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(OCCUPATION_GENERAL_ICON_PATH), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsGeneral));
            var n = t.Damage ?? e.Damage;
            a = t.Cd ?? e.Cd / 1e3;
            o = t.Cost ?? e.Cost;
            n = this.l0y(n, a, o);
            a = this._0y(e);
            o = [this.SetTextureAsync(r.TipsBgIcon; this.GetTexture(0));
this.SetTextureAsync(s.Icon; this.GetTexture(6));
this.SetTextureAsync(i; this.GetTexture(3))];
            r = (void 0 !== this.R0m && o.push(this.R0m.RefreshByDataAsync(n)), void 0 !== this.Gxt && o.push(this.Gxt.RefreshByDataAsync(a)), await Promise.all(o), !StringUtils_1.StringUtils.IsBlank(e.StarDesc));
            s = (this.GetItem(12).SetUIActive(r); this.GetItem(13).SetUIActive(r), r && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), e.StarDesc, ...this.RFS(e)); t.OperationMode === DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover);
            n = DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(t.ItemId);
            a = !0 === t.ShowCombine && n && !s;
            this.GetButton(15).RootUIComp.SetUIActive(a);
            this.GetButton(16).RootUIComp.SetUIActive(!0 === t.ShowSell);
            this.y0M();
            this.LcM = 0;
            this.c0y();
            this.GetScrollViewWithScrollbar(21)?.SetScrollProgress(0);
            this.ONS()
        }
    }
    y0M()
    {
        var i = this.fGt?.OperationMode === DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected && !Info_1.Info.IsInGamepad();
        this.GetItem(18)?.SetUIActive(i)
    }
    c0y()
    {
        if (void 0 !== this.fGt && !0 === this.RootItem?.IsValid())
        {
            var t = this.fGt.From;
            if (t !== DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed)
            {
                var e = this.fGt.GridItem;
                if (void 0 !== e)
                {
                    let i = this.fGt.GridSize ?? 0;
                    0 === i && (i = e.Width);
                    var r;
                    s = this.qNS() * i;
                    n = this.RootItem.GetWidth();
                    a = e.GetUIWorldPosition();
                    o = n / 2;
                    h = e.Width / 2;
                    _ = this.fGt.ChangeY ?? a.Z;
                    t === DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Shop ? (this.s0y.Set(.5, 1); this.RootItem.SetPivot(this.s0y.ToUeVector2D()); r = a.X - h - o; this.m1y.X = r - s; this.m1y.Z = _; this.RootItem.SetUIWorldLocation(this.m1y.ToUeVectorOld())) : t === DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Bag ? (this.s0y.Set(.5, 1); this.RootItem.SetPivot(this.s0y.ToUeVector2D()); r = a.X + h + o; this.m1y.X = r + s; this.m1y.Z = _; this.RootItem.SetUIWorldLocation(this.m1y.ToUeVectorOld())) : t === DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Bench ? (this.s0y.Set(.5, 0); this.RootItem.SetPivot(this.s0y.ToUeVector2D()); a = this.qNS() * ADAPTIVE_GAP_RATE * i + n, (h = LguiUtil_1.LguiUtil.GetAdaptiveTipsPositionByParam(e; this.RootItem,
                    {
                        RealWidth: a
                    })).Z = _; this.RootItem.SetUIWorldLocation(h.ToUeVectorOld())) : t === DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Battle && (o = {
                        RealWidth: GAP_WITHOUT_STAR * ADAPTIVE_GAP_RATE * i + n,
                        BottomOffset: ADAPTIVE_BOTTOM_OFFSET
                    }; this.bcM() && (o.TopOffset = ADAPTIVE_TOP_OFFSET); r = LguiUtil_1.LguiUtil.GetAdaptiveTipsPositionByParam(e; this.RootItem, o); this.RootItem.SetUIWorldLocation(r.ToUeVectorOld()))
                }
            }
        }
    }
    bcM()
    {
        var i = this.fGt?.ItemLeftTopPos;
        return void 0 !== i && i.RowIndex >= DangoBrawlDefine_1.DangoBrawlConst.DefaultGridWeight - 1
    }
    qNS()
    {
        var i;
        return !(void 0 === this.fGt || this.fGt.ItemId <= 0) && (i = DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateId(this.fGt.ItemId), 0 < DangoBrawlUtil_1.DangoBrawlUtil.GetTemplateStarPanelPosList(i).length) ? GAP_WITH_STAR : GAP_WITHOUT_STAR
    }
    SetMaskAttach(i)
    {
        this.lLt = i
    }
    SetTipsVisible(i)
    {
        i ? (i = this.fGt?.OperationMode !== DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover; this.lLt?.RootUIComp?.SetUIActive(i); this.LNS || (this.LNS = !0; this.iU_?.StopSequenceByKey("Close"); this.iU_?.PlaySequence("Start")); this.ONS()) : (++this.AuM; this.lLt?.RootUIComp?.SetUIActive(!1); this.LNS ? (this.LNS = !1; this.iU_?.PlaySequence("Close"); this.fGt = void 0) : this.SetUiActive(!1); this.kNS(!1))
    }
    ONS()
    {
        var i = this.LNS && this.fGt?.OperationMode === DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Hover;
        this.kNS(i)
    }
    kNS(i)
    {
        var t;
        Info_1.Info.IsPcPlatform() && this.BNS !== i && void 0 !== (t = LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystem) && ((this.BNS = i) ? t.OnScrollTriggeredDelegate.Bind(this.xNS) : t.OnScrollTriggeredDelegate.Unbind())
    }
    GetCombineInfoBtnItem()
    {
        return this.GetButton(15)?.RootUIComp
    }
}
exports.DangoBrawlItemTipsBase = DangoBrawlItemTipsBase;
//# sourceMappingURL=DangoBrawlItemTipsBase.js.map
