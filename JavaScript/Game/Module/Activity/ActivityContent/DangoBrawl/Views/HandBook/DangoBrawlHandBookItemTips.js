"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookItemTips = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlItemTipsAttrItem_1 = require("../ItemTips/DangoBrawlItemTipsAttrItem");
DangoBrawlItemTipsDescItem_1 = require("../ItemTips/DangoBrawlItemTipsDescItem");
DangoBrawlOutBackpackCostItem_1 = require("../OutBackpack/DangoBrawlOutBackpackCostItem");
DangoBrawlHandBookItemTipsSlot_1 = require("./DangoBrawlHandBookItemTipsSlot");
DangoBrawlOccupationTagItem_1 = require("./DangoBrawlOccupationTagItem");
class DangoBrawlHandBookItemTips extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.MFS = "T_DangoBrawl_TipsIconDamage";
        this.EFS = "T_DangoBrawl_TipsIconCd";
        this.IFS = "T_DangoBrawl_TipsIconCost";
        this.R0m = void 0;
        this.Gxt = void 0;
        this.ESc = void 0;
        this.B1c = void 0;
        this.U1a = void 0;
        this.fGt = void 0;
        this.zLg = () => new DangoBrawlItemTipsAttrItem_1.DangoBrawlItemTipsAttrItem;
        this._su = () => new DangoBrawlItemTipsDescItem_1.DangoBrawlItemTipsDescItem;
        this.ySc = () => new DangoBrawlOccupationTagItem_1.DangoBrawlOccupationTagItem;
        this.a0y = () =>
        {
            void 0 !== this.fGt && UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: this.fGt.ItemId,
                AllowCombine: !1,
                UseActData: !1,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        }
    }
    l0y(t, e, i)
    {
        var r = [];
        return 0 < t && r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.MFS),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsDamage,
            AttrValue: t.toString()
        })), 0 < e && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCd2Second) ?? "", r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.EFS),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCd,
            AttrValue: StringUtils_1.StringUtils.Format(t, e.toFixed(1).replace(/\.0$/, ""))
        }))), 0 < i && r.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsAttrData,
        {
            AttrIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this.IFS),
            AttrName: DangoBrawlDefine_1.EDangoBrawlTextKey.ItemTipsCost,
            AttrValue: i.toString()
        })), r
    }
    TFS(t)
    {
        if (void 0 === t) return [];
        var e = t;
        i = [];
        for (let t = 0; t < e.ArrayString.length; t++) i[t] = e.ArrayString[t] ?? "";
        return i
    }
    _0y(e)
    {
        var i = [];
        for (let t = 0; t < e.SpeEffectDesc.length; t++)
        {
            var r = t < e.SpeEffectDescParam.length ? e.SpeEffectDescParam[t] : void 0;
            i.push(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsDescData,
            {
                Desc: e.SpeEffectDesc[t] ?? "",
                DescParams: this.TFS(r)
            }))
        }
        return i
    }
    RFS(e)
    {
        var i = [];
        for (let t = 0; t < e.StarDescParam.length; t++) i[t] = e.StarDescParam[t] ?? "";
        return i
    }
    u0y()
    {
        if (void 0 !== this.fGt)
        {
            var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlAllCompose();
            if (void 0 !== t)
                for (const e of t)
                    if (e.NeedItems.includes(this.fGt.ItemId) || e.ResultItemId === this.fGt.ItemId) return !0
        }
        return !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIMultiTemplateLayout], [4, UE.UIItem], [7, UE.UIVerticalLayout], [8, UE.UIItem], [10, UE.UIVerticalLayout], [9, UE.UIItem], [11, UE.UISprite], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIButtonComponent], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem]];
        this.BtnBindInfo = [[14;
this.a0y]]
    }
    async OnBeforeStartAsync()
    {
        this.B1c = new DangoBrawlHandBookItemTipsSlot_1.DangoBrawlHandBookItemTipsSlot;
        this.U1a = new DangoBrawlOutBackpackCostItem_1.DangoBrawlOutBackpackCostItem;
        this.R0m = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7); this.zLg; this.GetItem(8).GetOwner());
        this.Gxt = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(10); this._su; this.GetItem(9).GetOwner());
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(3); this.ySc; this.GetItem(4).GetOwner()), await Promise.all([this.B1c.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.U1a.CreateThenShowByActorAsync(this.GetItem(17).GetOwner())])
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(13))
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(13))
    }
    async RefreshAsync(t)
    {
        this.fGt = t;
        var e, i, r, a, n, o;
        s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(t.ItemId);
        void 0 !== s && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(t.ItemQuality), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.ItemName); this.GetItem(1)?.SetUIActive(!t.IsUnlocked); n = s.OccupationId; n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(n)?.TagIdList ?? []; o = s.Damage; a = s.Cd / 1e3; i = s.Cost; r = s.IsSpeItem; o = this.l0y(o, a, i); a = this._0y(s); this.ESc?.RefreshByData(n); this.R0m?.RefreshByData(o); this.Gxt?.RefreshByData(a), (n = []).push(this.SetTextureAsync(e.HandBookBgIcon; this.GetTexture(0))), void 0 !== this.B1c && n.push(this.B1c.RefreshAsync(t.ItemId)), await Promise.all(n); this.VQv(i); o = !StringUtils_1.StringUtils.IsBlank(s.StarDesc); this.GetSprite(11)?.SetUIActive(o); this.GetItem(12)?.SetUIActive(o), o && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), s.StarDesc; this.RFS(s)); this.GetButton(14)?.RootUIComp.SetUIActive(this.u0y()); this.GetItem(18)?.SetUIActive(r))
    }
    VQv(t)
    {
        this.GetItem(17)?.SetUIActive(0 < t), t <= 0 || void 0 === this.U1a || this.U1a.SetCostNum(t)
    }
}
exports.DangoBrawlHandBookItemTips = DangoBrawlHandBookItemTips;
//# sourceMappingURL=DangoBrawlHandBookItemTips.js.map
