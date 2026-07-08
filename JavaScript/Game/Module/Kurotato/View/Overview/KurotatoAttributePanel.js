"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttributePanel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoAttributePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LoopScrollView = void 0;
        this.f6m = 1;
        this.tZp = void 0;
        this.jgv = new Map;
        this.iPv = void 0;
        this.rPv = void 0;
        this.oPv = () =>
        {
            this.RefreshAttributeList()
        };
        this.kqe = () =>
        {
            this.f6m = 1 === this.GetExtendToggle(0).GetToggleState() ? 2 : 1;
            this.CdC()
        };
        this.zb1 = () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoAttributeDetailView")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.kqe], [3;
this.zb1]]
    }
    OnStart()
    {
        this.edC();
        this.R3a();
        this.CdC();
        this.nPv()
    }
    OnBeforeDestroy()
    {
        this.sPv()
    }
    nPv()
    {
        var t = ModelManager_1.ModelManager.KurotatoModel.BattleData.GetPlayerAttrSet();
        t && (this.iPv = t; this.rPv = (0, puerts_1.toManualReleaseDelegate)(this.oPv), t.AssignAllAttrListen(this.rPv))
    }
    sPv()
    {
        this.iPv && this.rPv && this.iPv.RemoveAllAttrListen(this.rPv);
        this.iPv = void 0;
        this.rPv && ((0, puerts_1.releaseManualReleaseDelegate)(this.oPv); this.rPv = void 0)
    }
    SetSavePropertyMap(t)
    {
        this.tZp = t;
        this.LoopScrollView && this.CdC()
    }
    ShowPreview(t)
    {
        this.jgv.clear();
        for (const i of t) this.jgv.set(i.PropertyId, i);
        this.LoopScrollView && this.CdC()
    }
    ClearPreview()
    {
        this.jgv.clear();
        this.LoopScrollView && this.CdC()
    }
    RefreshAttributeList()
    {
        if (this.LoopScrollView)
        {
            var i = this.cov();
            e = this.LoopScrollView.GetDisplayGridStartIndex();
            s = this.LoopScrollView.GetDisplayGridEndIndex();
            for (let t = Math.max(0, e); t <= s && t < i.length; t++)
            {
                var r = this.LoopScrollView.TryGetCachedData(t);
                r && r.AttrId === i[t].AttrId && r.Value !== i[t].Value && (i[t].JustChanged = !0)
            }
            this.LoopScrollView.RefreshByData(i)
        }
    }
    OnCheckBattleChildViewPanelShowCondition()
    {
        return !1
    }
    edC()
    {
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(), () => new AttributeItem)
    }
    R3a()
    {
        this.GetExtendToggle(0).SetToggleState(1 !== this.f6m ? 1 : 0)
    }
    CdC()
    {
        this.LoopScrollView.RefreshByData(this.cov())
    }
    cov()
    {
        const e = ModelManager_1.ModelManager.KurotatoModel.BattleData;
        s = void 0 !== this.tZp;
        return ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(t => t.RoleType === this.f6m).sort((t, i) => t.Priority - i.Priority).map(t =>
        {
            var i = !s && e.IsPlayerPropertyLocked(t.Id);
            return {
                AttrId: t.Id,
                Value: this.tZp ? this.tZp[t.Id.toString()] ?? 0 : e.GetPlayerPropertyValue(t.Id),
                IsRecommend: !1,
                BaseValue: t.BasicValue,
                IsLocked: i,
                LockedValue: i ? e.GetPlayerPropertyLockedValue(t.Id) : 0,
                Preview: this.jgv.get(t.Id)
            }
        })
    }
}
exports.KurotatoAttributePanel = KurotatoAttributePanel;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UINiagara], [7, UE.UISprite]]
    }
    Refresh(i, t, e)
    {
        var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(i.AttrId);
        s = (this.SetTextureByPath(s.Icon; this.GetTexture(0)); this.GetText(1).ShowTextNew(s.ShowName); this.GetText(2));
        r = i.IsLocked ?? !1;
        a = i.Preview;
        h = void 0 !== a && void 0 !== a.LockValue;
        if (r) s.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(i.AttrId, i.LockedValue ?? 0));
        else if (h && void 0 !== a && void 0 !== a.LockValue) s.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(i.AttrId, a.LockValue));
        else
        {
            let t = KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(i.AttrId, i.Value);
            void 0 === a || StringUtils_1.StringUtils.IsEmpty(a.ValueStr) || (t = t + " " + a.ValueStr);
            s.SetText(t)
        }
        KurotatoUtil_1.KurotatoUtil.ApplyAttrColor(s, i.Value, i.BaseValue, r || h);
        a = e % 2 == 0;
        this.GetSprite(3).SetUIActive(a);
        this.GetSprite(4).SetUIActive(!a);
        s = this.GetSprite(5);
        s.SetChangeColor(a, s.changeColor);
        r = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(ModelManager_1.ModelManager.KurotatoModel.GetRoleId())?.MainProperty;
        this.GetSprite(7).SetUIActive(r?.includes(i.AttrId) ?? !1), i.JustChanged && this.dov()
    }
    dov()
    {
        var t = this.GetUiNiagara(6);
        t && (t.SetUIActive(!1); t.SetUIActive(!0))
    }
}
//# sourceMappingURL=KurotatoAttributePanel.js.map
