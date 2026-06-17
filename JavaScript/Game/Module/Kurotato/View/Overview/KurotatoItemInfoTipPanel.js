"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoItemInfoTipPanel = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
PopupCaptionToggleItem_1 = require("../../../../Ui/Common/PopupCaptionToggleItem");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
KurotatoUtil_1 = require("../../KurotatoUtil");
KurotatoWeaponTagItem_1 = require("../AttrSelect/KurotatoWeaponTagItem");
KurotatoPopupWeaponBuildItem_1 = require("../PopupItemDetail/KurotatoPopupWeaponBuildItem");
class KurotatoItemInfoTipPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.pdC = new PopupCaptionToggleItem_1.PopupCaptionToggleItem;
        this.Ihm = void 0;
        this.QcC = void 0;
        this.XcC = void 0;
        this.YcC = void 0;
        this.jlo = void 0;
        this.f6m = 0;
        this.KO1 = 0;
        this.y1p = !0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UITexture], [3, UE.UIVerticalLayout], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIVerticalLayout], [12, UE.UIVerticalLayout], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIVerticalLayout], [16, UE.UIItem], [17, UE.UITexture], [18, UE.UIItem], [19, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {

        this.WcC();
        this.tdC();
        this.idC();
        this.SdC(), await Promise.all([this.vdC()])
    }
    WcC()
    {

        this.Ihm = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () => new PropertyInfoItem)
    }
    async vdC()
    {

        await this.pdC.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    idC()
    {

        this.XcC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), () => new KurotatoPopupWeaponBuildItem_1.KurotatoPopupWeaponBuildItem);
        this.YcC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(12), () => new KurotatoPopupWeaponBuildItem_1.KurotatoPopupWeaponBuildItem)
    }
    tdC()
    {

        this.QcC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), () =>
        {

            var t = new KurotatoWeaponTagItem_1.KurotatoWeaponTagItem;
            return t.SetClickCb((t, i) =>
            {

                this.RefreshBuildInfo(t, i)
            }), t
        })
    }
    SdC()
    {

        this.jlo = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), () => new SkillItem)
    }
    OnStart()
    {

        this.pdC.SetUiActive(!1)
    }
    RefreshBuildInfo(t, i)
    {

        0 === i ? this.CloseBuildInfo() : (i = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponGroupConfigByWeaponId(t.WeaponId).WeaponBuildIds.map(t => (
        {

            BuildId: t,
            BuildLevel: ModelManager_1.ModelManager.KurotatoModel.GetWeaponBuildLevelByBuildId(t)
        })); this.y1p ? this.ShowBuildInfoLeft(i) : this.ShowBuildInfoRight(i))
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
    Refresh(t, i; e = !0)
    {

        this.f6m = t;
        this.KO1 = i;
        this.y1p = e;
        this.nOe()
    }
    nOe()
    {

        this.CloseBuildInfo();
        this.KO1 <= 0 || (0 === this.f6m ? this.ydC() : this.odC())
    }
    odC()
    {

        var t = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = t.GetItemConfigByItemId(this.KO1);
        t = t.GetQualityByQuality(i.Quality);
        this.QcC.SetActive(!1);
        this.GetItem(9).SetUIActive(!StringUtils_1.StringUtils.IsEmpty(i.Tag));
        this.GetText(0).ShowTextNew(i.Name);
        this.SetTextureByPath(t.InfoQualityTexture; this.GetTexture(17));
        this.SetTextureByPath(i.Icon; this.GetTexture(2));
        this.Ihm.RefreshByData([]);
        this.jlo.RefreshByData([[i.Desc, []]]);
        this.GetText(10).ShowTextNew(i.Tag);
        this.GetItem(18).SetUIActive(!1)
    }
    ydC()
    {

        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        e = ModelManager_1.ModelManager.KurotatoModel;
        s = e.GetWeaponDataByIncId(this.KO1);
        var t = i.GetWeaponConfigByWeaponId(s.WeaponId);
        r = i.GetWeaponGroupConfigByWeaponId(s.WeaponId);
        o = i.GetQualityByQuality(t.Quality);
        o = (this.QcC.SetActive(!0); this.GetItem(9).SetUIActive(!1); this.GetText(0).ShowTextNew(t.Name); this.SetTextureByPath(o.InfoQualityTexture; this.GetTexture(17)); this.SetTextureByPath(t.Icon; this.GetTexture(2)); t.ShowProperty.map(t => i.GetPropertyById(t)));
        this.Ihm.RefreshByData(o.sort((t, i) => t.Priority - i.Priority).map(t => t.Id));
        this.jlo.RefreshByData([[t.Desc, t.DescParams]]);
        this.ShowBuildInfoLeft(r.WeaponBuildIds.map(t => (
        {

            BuildId: t,
            BuildLevel: e.GetWeaponBuildLevelByBuildId(t)
        })));
        this.QcC.RefreshByData(r.WeaponBuildIds.map(t => (
        {

            BuildId: t,
            WeaponId: s.WeaponId
        })));
        this.GetItem(18).SetUIActive(!1);
        this.GetText(19).SetText("0")
    }
}
exports.KurotatoItemInfoTipPanel = KurotatoItemInfoTipPanel;
class PropertyInfoItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText]]
    }
    Refresh(t, i, e)
    {

        var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t);
        this.SetTextureByPath(s.Icon; this.GetTexture(0));
        this.GetText(1).ShowTextNew(s.ShowName);
        this.GetText(2).SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t, s.Max))
    }
}
class SkillItem extends GridProxyAbstract_1.GridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, i, e)
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t[0], t[1])
    }
}
//# sourceMappingURL=KurotatoItemInfoTipPanel.js.map
