"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoCardInfoItem = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView");
KurotatoUtil_1 = require("../../KurotatoUtil");
KurotatoPopupWeaponBuildItem_1 = require("../PopupItemDetail/KurotatoPopupWeaponBuildItem");
KurotatoWeaponTagItem_1 = require("./KurotatoWeaponTagItem");
class KurotatoCardInfoItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.TPp = void 0;
        this.RPp = [];
        this.QcC = void 0;
        this.XcC = void 0;
        this.YcC = void 0;
        this.JcC = !1;
        this.zcC = void 0;
        this.ZcC = t =>
        {

            this.zcC?.(this.Pe.SelectionId; 1 === t)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIMultiTemplateScrollViewComponent], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIExtendToggle], [8, UE.UIHorizontalLayout], [9, UE.UIExtendToggle], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIVerticalLayout], [14, UE.UIVerticalLayout], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UISprite]];
        this.BtnBindInfo = [[7;
this.ZcC]]
    }
    OnStart()
    {

        this.LPp();
        this.tdC();
        this.idC()
    }
    tdC()
    {

        this.QcC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(8), () =>
        {

            var t = new KurotatoWeaponTagItem_1.KurotatoWeaponTagItem;
            return t.SetClickCb((t, i) =>
            {

                this.ShowBuildInfo()
            }), t
        })
    }
    LPp()
    {

        this.TPp = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4))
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
    odC()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = t.GetItemConfigByItemId(this.Pe.Id);
        e = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(i.Effect);
        s = KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams);
        this.RPp.length = 0;
        for (const r of e) this.RPp.push(new AttrInfoItemData(r));
        this.RPp.push(new DesItemData(s));
        s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.RPp);
        this.TPp.RefreshByData(s);
        this.QcC.SetActive(!1);
        s = !StringUtils_1.StringUtils.IsEmpty(i.Tag);
        this.GetItem(10).SetUIActive(s);
        this.GetItem(11).SetUIActive(this.Pe.HasBuy);
        this.GetText(3).SetUIActive(!0);
        this.GetItem(17).SetUIActive(0 === e.length);
        this.GetMultiTemplateScrollViewComponent(4).RootUIComp.SetUIActive(0 < e.length);
        e = t.GetQualityByQuality(i.Quality);
        this.SetTextureByPath(e.CardQualityTexture; this.GetTexture(0));
        this.SetTextureByPath(i.Icon; this.GetTexture(1));
        this.GetTexture(1).SetColor(UE.Color.FromHex(e.QualityColor));
        this.GetSprite(20).SetColor(UE.Color.FromHex(e.QualityBoxColor));
        this.GetText(2).ShowTextNew(i.Name);
        this.GetText(3).ShowTextNew(i.Desc), s && this.GetText(12).ShowTextNew(i.Tag);
        this.GetItem(6).SetUIActive(this.Pe.IsRecommend);
        this.GetExtendToggle(7).GetRootComponent().SetUIActive(this.Pe.ShowLock);
        this.GetExtendToggle(7).SetToggleState(this.Pe.HasLock ? 0 : 1)
    }
    rdC()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = t.GetWeaponConfigByWeaponId(this.Pe.Id);
        e = (this.QcC.SetActive(!0); this.GetItem(10).SetUIActive(!1); this.GetItem(11).SetUIActive(this.Pe.HasBuy); this.GetText(3).SetUIActive(!0); this.GetItem(17).SetUIActive(!1); this.GetMultiTemplateScrollViewComponent(4).RootUIComp.SetUIActive(!0); t.GetQualityByQuality(i.Quality));
        e = (this.SetTextureByPath(e.CardQualityTexture; this.GetTexture(0)); this.SetTextureByPath(i.Icon; this.GetTexture(1)); this.GetTexture(1).SetColor(UE.Color.FromHex(e.QualityColor)); this.GetSprite(20).SetColor(UE.Color.FromHex(e.QualityBoxColor)); this.GetText(2).ShowTextNew(i.Name); this.GetText(3).ShowTextNew(i.Desc); this.GetItem(6).SetActive(this.Pe.IsRecommend); this.GetExtendToggle(7).SetToggleState(this.Pe.HasLock ? 0 : 1), KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i.DescParams));
        e = (this.RPp.length = 0; this.RPp.push(new DesItemData(e)), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.RPp));
        this.TPp.RefreshByData(e);
        e = t.GetWeaponGroupById(i.GroupId).WeaponBuildIds.map(t => (
        {

            BuildId: t,
            WeaponId: this.Pe.Id
        }));
        this.QcC.RefreshByData(e)
    }
    ShowBuildInfo()
    {

        if (0 === this.Pe.CardType)
        {

            if (this.JcC) this.CloseBuildInfo();
            else
            {

                var t = ConfigManager_1.ConfigManager.KurotatoConfig;
                const i = ModelManager_1.ModelManager.KurotatoModel;
                t = t.GetWeaponGroupConfigByWeaponId(this.Pe.Id);
                this.ShowBuildInfoLeft(t.WeaponBuildIds.map(t => (
                {

                    BuildId: t,
                    BuildLevel: i.GetWeaponBuildLevelByBuildId(t)
                })))
            }
            this.JcC = !this.JcC
        }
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
}
exports.KurotatoCardInfoItem = KurotatoCardInfoItem;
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
