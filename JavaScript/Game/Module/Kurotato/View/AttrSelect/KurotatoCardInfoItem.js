"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoCardInfoItem = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView");
KurotatoUtil_1 = require("../../KurotatoUtil");
KurotatoPopupWeaponBuildItem_1 = require("../PopupItemDetail/KurotatoPopupWeaponBuildItem");
KurotatoWeaponTagItem_1 = require("./KurotatoWeaponTagItem");
INFINITE_STACK_COUNT = 999;
class KurotatoCardInfoItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.qxp = void 0;
        this.Gxp = [];
        this.Ww0 = new KurotatoWeaponTagItem_1.KurotatoWeaponTagItem;
        this.XcC = void 0;
        this.YcC = void 0;
        this.zcC = void 0;
        this.kM0 = void 0;
        this.lLv = void 0;
        this.uLv = t =>
        {
            Info_1.Info.IsInTouch() && (1 === t ? this.lLv?.(!0; this.cLv()) : this.lLv?.(!1, []))
        };
        this.dLv = () =>
        {
            Info_1.Info.IsInTouch() || this.lLv?.(!0; this.cLv())
        };
        this.mLv = () =>
        {
            Info_1.Info.IsInTouch() || this.lLv?.(!1, [])
        };
        this.qM0 = (t, i) =>
        {
            this.RefreshBuildInfoByCheckedTags();
            this.kM0?.(i)
        };
        this.ZcC = t =>
        {
            this.zcC?.(this.Pe.SelectionId; 1 === t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIMultiTemplateScrollViewComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIExtendToggle], [8, UE.UIItem], [9, UE.UIExtendToggle], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIVerticalLayout], [14, UE.UIVerticalLayout], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UISprite], [21, UE.UIText], [22, UE.UIItem], [23, UE.UISprite], [24, UE.UINiagara], [25, UE.UISprite], [26, UE.UIItem], [27, UE.UISprite], [28, UE.UISprite], [29, UE.UIExtendToggle], [30, UE.UIItem]];
        this.BtnBindInfo = [[7;
this.ZcC], [29;
this.uLv]]
    }
    OnStart()
    {
        this.Oxp();
        this.idC();
        this.OM0();
        this.CloseBuildInfo();
        var t = this.GetExtendToggle(29);
        t?.OnPointEnterCallBack.Bind(this.dLv), t?.OnPointExitCallBack.Bind(this.mLv)
    }
    async OnBeforeStartAsync()
    {
        await this.Kw0()
    }
    OnBeforeDestroy()
    {
        this.lLv?.(!1, [])
    }
    OM0()
    {
        var t = {
            UiText: this.GetText(3),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    async Kw0()
    {
        await this.Ww0.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
        this.Ww0.SetClickCb(this.qM0)
    }
    Oxp()
    {
        this.qxp = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4))
    }
    idC()
    {
        this.XcC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(13), () => new KurotatoPopupWeaponBuildItem_1.KurotatoPopupWeaponBuildItem);
        this.YcC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(14), () => new KurotatoPopupWeaponBuildItem_1.KurotatoPopupWeaponBuildItem)
    }
    Refresh(t)
    {
        0 === (this.Pe = t).CardType ? this.rdC() : this.odC()
    }
    SetLockToggleCb(t)
    {
        this.zcC = t
    }
    SetBuildTagClickCb(t)
    {
        this.kM0 = t
    }
    SetAttrPreviewCb(t)
    {
        this.lLv = t
    }
    ClearAttrPreviewSelection()
    {
        this.GetExtendToggle(29)?.SetToggleStateForce(0, !1)
    }
    cLv()
    {
        var t, i;
        return this.Pe && 0 !== this.Pe.CardType && (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(this.Pe.Id)) ? (t = KurotatoUtil_1.KurotatoUtil.GetItemAttrPreviewList(i.Effect).map(t => (
        {
            PropertyId: t.PropertyId,
            ValueStr: t.Text
        })); i = KurotatoUtil_1.KurotatoUtil.GetItemAttrLockPreviewList(i.Effect).map(t => (
        {
            PropertyId: t.PropertyId,
            ValueStr: "",
            LockValue: t.LockValue
        })), [...t, ...i]) : []
    }
    odC()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = t.GetItemConfigByItemId(this.Pe.Id);
        e = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(i.Effect, !0);
        s = KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams);
        this.Gxp.length = 0;
        for (const r of e) this.Gxp.push(new AttrInfoItemData(r));
        this.Gxp.push(new DesItemData(s));
        s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Gxp);
        this.qxp.RefreshByData(s);
        this.Ww0.SetUiActive(!1);
        s = !StringUtils_1.StringUtils.IsEmpty(i.Tag);
        this.GetItem(10).SetUIActive(s);
        this.GetItem(11).SetUIActive(this.Pe.HasBuy);
        this.GetSprite(23).SetUIActive(this.Pe.HasBuy);
        this.GetText(3).SetUIActive(!0);
        this.GetItem(17).SetUIActive(0 === e.length);
        this.GetMultiTemplateScrollViewComponent(4).RootUIComp.SetUIActive(0 < e.length);
        e = t.GetQualityByQuality(i.Quality);
        this.SetTextureByPath(e.CardQualityTexture; this.GetTexture(0));
        this.SetTextureByPath(i.Icon; this.GetTexture(1));
        this.GetSprite(20).SetColor(UE.Color.FromHex(e.QualityBoxColor));
        this.GetUiNiagara(24).SetColor(UE.Color.FromHex(e.ItemGridNiagaraColor));
        this.GetText(2).ShowTextNew(i.Name);
        this.GetText(2).SetColor(UE.Color.FromHex(e.QualityColor));
        this.GetText(3).SetText(KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams)), s && this.GetText(12).ShowTextNew(i.Tag);
        this.GetItem(6).SetUIActive(this.Pe.IsRecommend);
        this.GetExtendToggle(7).GetRootComponent().SetUIActive(this.Pe.ShowLock && !this.Pe.HasBuy);
        this.GetExtendToggle(7).SetToggleState(this.Pe.HasLock ? 0 : 1);
        this.RefreshHoldNum();
        this.GetSprite(25).SetUIActive(!1);
        this.GetItem(26).SetUIActive(!1)
    }
    RefreshHoldNum()
    {
        var t, i;
        this.Pe && 0 !== this.Pe.CardType && (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(this.Pe.Id)) && (i = ModelManager_1.ModelManager.KurotatoModel.GetHoldItemCount(t.Id); this.GetItem(22).SetUIActive(t.MaxStackCount < INFINITE_STACK_COUNT); this.GetText(21).SetText(i + "/" + t.MaxStackCount))
    }
    rdC()
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = t.GetWeaponConfigByWeaponId(this.Pe.Id);
        e = t.GetWeaponGroupConfigByWeaponId(this.Pe.Id);
        s = 0 < e.WeaponBuildIds.length;
        r = (this.Ww0.SetUiActive(s); this.GetItem(10).SetUIActive(!1); this.GetItem(11).SetUIActive(this.Pe.HasBuy); this.GetSprite(23).SetUIActive(this.Pe.HasBuy); this.GetText(3).SetUIActive(!0); this.GetItem(17).SetUIActive(!1); this.GetMultiTemplateScrollViewComponent(4).RootUIComp.SetUIActive(!0); t.GetQualityByQuality(i.Quality));
        r = (this.SetTextureByPath(r.CardQualityTexture; this.GetTexture(0)); this.SetTextureByPath(e.Icon; this.GetTexture(1)); this.GetSprite(20).SetColor(UE.Color.FromHex(r.QualityBoxColor)); this.GetUiNiagara(24).SetColor(UE.Color.FromHex(r.ItemGridNiagaraColor)); this.GetText(2).ShowTextNew(i.Name); this.GetText(2).SetColor(UE.Color.FromHex(r.QualityColor)); this.GetText(3).SetText(KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams)); this.GetItem(6).SetUIActive(this.Pe.IsRecommend); this.GetExtendToggle(7).GetRootComponent().SetUIActive(this.Pe.ShowLock && !this.Pe.HasBuy); this.GetExtendToggle(7).SetToggleState(this.Pe.HasLock ? 0 : 1); this.GetItem(22).SetUIActive(!1); this.Pe.Id);
        h = KurotatoUtil_1.KurotatoUtil.GetWeaponPropertyDisplayList(i.ShowProperty, r);
        o = (i.AttackDes && (o = KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.AttackDes, i.AttackDesParam, r, 0, !0); t = t.GetPropertyById(7), h.unshift(
        {
            Icon: t?.Icon ?? "",
            Text: o,
            PropertyId: t?.Id ?? 0
        })); this.Gxp.length = 0, h.forEach(t =>
        {
            this.Gxp.push(new WeaponAttrInfoItemData(t))
        }), KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams, r));
        t = (this.Gxp.push(new DesItemData(o)), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Gxp));
        h = (this.qxp.RefreshByData(t); this.CloseBuildInfo(), e.WeaponBuildIds.map(t => (
        {
            BuildId: t,
            WeaponId: this.Pe.Id
        })));
        i = (this.Ww0.SetChecked(!1), s && this.Ww0.Refresh(h); this.SetComposeUpgradeVisible(!1); this.GetItem(26).SetUIActive(!0); this.GetSprite(27));
        r = this.GetSprite(28);
        i.SetChangeColor(this.Pe.HasBuy, i.changeColor);
        r.SetChangeColor(this.Pe.HasBuy, r.changeColor)
    }
    SetComposeUpgradeVisible(t)
    {
        this.GetSprite(25).SetUIActive(t)
    }
    RefreshBuildTagLevel()
    {
        var t;
        this.Pe && 0 === this.Pe.CardType && (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponGroupConfigByWeaponId(this.Pe.Id)) && 0 !== t.WeaponBuildIds.length && (this.Ww0.Refresh(t.WeaponBuildIds.map(t => (
        {
            BuildId: t,
            WeaponId: this.Pe.Id
        }))); this.RefreshBuildInfoByCheckedTags())
    }
    RefreshBuildInfoByCheckedTags()
    {
        if (0 === this.Pe.CardType)
            if (this.Ww0.IsChecked())
            {
                var t = this.Ww0.GetDataList();
                if (t && 0 !== t.length)
                {
                    const i = ModelManager_1.ModelManager.KurotatoModel;
                    t = t.map(t => (
                    {
                        BuildId: t.BuildId,
                        BuildLevel: i.GetWeaponBuildLevelByBuildId(t.BuildId)
                    }));
                    this.ShowBuildInfoLeft(t)
                }
                else this.CloseBuildInfo()
            }
        else this.CloseBuildInfo()
    }
    ClearBuildTagSelection()
    {
        this.Ww0.SetChecked(!1);
        this.CloseBuildInfo()
    }
    ShowBuildInfoLeft(t)
    {
        this.XcC.SetActive(!0);
        this.YcC.SetActive(!1);
        this.XcC.RefreshByData(t)
    }
    ShowBuildInfoRight(t)
    {
        this.YcC.SetActive(!0);
        this.XcC.SetActive(!1);
        this.YcC.RefreshByData(t)
    }
    CloseBuildInfo()
    {
        this.XcC.SetActive(!1);
        this.YcC.SetActive(!1)
    }
    HasBuildTag()
    {
        return !(!this.Pe || 0 !== this.Pe.CardType) && 0 < (ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponGroupConfigByWeaponId(this.Pe.Id)?.WeaponBuildIds?.length ?? 0)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        var i;
        t = t[0];
        return "ShopRecommend" === t ? (i = this.GetItem(6)) ? [i, i] : void 0 : "ShopCardLock" === t ? (i = this.GetExtendToggle(7)?.GetRootComponent()) ? [i, i] : void 0 : "ShopBuildTag" === t ? (i = this.GetExtendToggle(9)?.GetRootComponent()) ? [i, i] : void 0 : "ShopCardDes" === t && (i = this.GetItem(30)) ? [i, i] : void 0
    }
}
exports.KurotatoCardInfoItem = KurotatoCardInfoItem;
class WeaponAttrInfoItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(t)
    {
        var i = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.PropertyId);
        i ? this.GetText(0).ShowTextNew(i.ShowName) : this.GetText(0).SetText("");
        this.GetText(1).SetText(t.Text)
    }
}
class WeaponAttrInfoItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new WeaponAttrInfoItem
    }
}
class AttrInfoItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture]]
    }
    Refresh(t)
    {
        this.GetText(0).SetText(t.Text);
        this.SetTextureByPath(t.Icon; this.GetTexture(1))
    }
}
class AttrInfoItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new AttrInfoItem
    }
}
class DesItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {
        var t = {
            UiText: this.GetText(0),
            ViewType: 0,
            ReportType: 12
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    Refresh(t)
    {
        this.GetText(0).SetText(t)
    }
}
class DesItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 2
    }
    CreateProxy()
    {
        return new DesItem
    }
}
//# sourceMappingURL=KurotatoCardInfoItem.js.map
