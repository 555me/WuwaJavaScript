"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttrSelectCard = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoAttrSelectCard extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.eVi = new KurotatoAttrSelectCardItem;
        this.qcC = void 0;
        this._Sv = void 0;
        this.GGt = () =>
        {
            this.qcC?.(this.Pe.SelectionId)
        };
        this.uSv = (t, e) =>
        {
            this._Sv?.(this.Pe.SelectionId, t, e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.GGt]]
    }
    async OnBeforeStartAsync()
    {
        await this.eVi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.eVi.SetAttrPreviewCb(this.uSv)
    }
    SetFunctionCb(t)
    {
        this.qcC = t
    }
    SetAttrPreviewCb(t)
    {
        this._Sv = t
    }
    ClearAttrPreviewSelection()
    {
        this.eVi.ClearAttrPreviewSelection()
    }
    GetSelectionId()
    {
        return this.Pe?.SelectionId ?? 0
    }
    IsRecommend()
    {
        return this.Pe?.IsRecommend ?? !1
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        if ("UpgradeRecommend" === t[0]) return this.eVi.GetGuideUiItemAndUiItemForShowEx(t)
    }
    Refresh(t, e, i)
    {
        this.Pe = t;
        this.eVi.Refresh(t);
        this.GetButton(1).GetRootComponent().SetUIActive(1 === t.SelectType)
    }
}
exports.KurotatoAttrSelectCard = KurotatoAttrSelectCard;
class KurotatoAttrSelectCardItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.NWe = void 0;
        this.Pe = void 0;
        this._Sv = void 0;
        this.cSv = t =>
        {
            Info_1.Info.IsInTouch() && (1 === t ? this._Sv?.(!0; this.dSv()) : this._Sv?.(!1, []))
        };
        this.mSv = () =>
        {
            Info_1.Info.IsInTouch() || this._Sv?.(!0; this.dSv())
        };
        this.gSv = () =>
        {
            Info_1.Info.IsInTouch() || this._Sv?.(!1, [])
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UITexture], [5, UE.UITexture], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIScrollViewWithScrollbarComponent], [11, UE.UIExtendToggle]];
        this.BtnBindInfo = [[11;
this.cSv]]
    }
    OnStart()
    {
        this.NWe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), () => new AttrListItem);
        var t = this.GetExtendToggle(11);
        t?.OnPointEnterCallBack.Bind(this.mSv), t?.OnPointExitCallBack.Bind(this.gSv)
    }
    OnBeforeDestroy()
    {
        this._Sv?.(!1, [])
    }
    SetAttrPreviewCb(t)
    {
        this._Sv = t
    }
    ClearAttrPreviewSelection()
    {
        this.GetExtendToggle(11)?.SetToggleStateForce(0, !1)
    }
    Refresh(t)
    {
        this.Pe = t;
        var e = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = e.GetItemConfigByItemId(t.ItemId);
        e = e.GetQualityByQuality(i.Quality);
        e = (this.SetTextureByPath(e.AttrSelectQualityBg; this.GetTexture(0)); this.GetTexture(1).SetColor(UE.Color.FromHex(e.AttrSelectCircleLight)); this.GetTexture(2).SetColor(UE.Color.FromHex(e.AttrSelectCircle)); this.GetSprite(3).SetColor(UE.Color.FromHex(e.AttrSelectFrame)); this.SetTextureByPath(e.AttrSelectLineTexture; this.GetTexture(4)); this.SetTextureByPath(i.Icon; this.GetTexture(5)); this.GetText(6).ShowTextNew(i.Name); this.GetText(6).SetColor(UE.Color.FromHex(e.AttrSelectCircleLight)), KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(i.Effect));
        this.NWe.RefreshByData(e.map(t => t.Text));
        this.GetItem(7).SetUIActive(t.IsRecommend)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        return "UpgradeRecommend" === t[0] && (t = this.GetItem(7)) ? [t, t] : void 0
    }
    dSv()
    {
        var t;
        return this.Pe && (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(this.Pe.ItemId)) ? KurotatoUtil_1.KurotatoUtil.GetItemAttrPreviewList(t.Effect).map(t => (
        {
            PropertyId: t.PropertyId,
            ValueStr: t.Text
        })) : []
    }
}
class AttrListItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, e, i)
    {
        this.GetText(0).SetText(t)
    }
}
//# sourceMappingURL=KurotatoAttrSelectCard.js.map
