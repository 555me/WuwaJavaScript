"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoAttributePanel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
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
        this.$xv = void 0;
        this.oPv = () =>
        {
            this.RefreshAttributeList()
        };
        this.Wxv = () =>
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
        this.CdC();
        this.R3a(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.oPv);
        this.$xv = (0, puerts_1.toManualReleaseDelegate)(this.Wxv), ModelManager_1.ModelManager.KurotatoModel.BattleData.AssignAllPlayerAttrListen(this.$xv)
    }
    HideAllChangeFx()
    {
        if (this.LoopScrollView)
        {
            var e = this.LoopScrollView.GetDisplayGridStartIndex();
            i = this.LoopScrollView.GetDisplayGridEndIndex();
            for (let t = Math.max(0, e); t <= i; t++) this.LoopScrollView.UnsafeGetGridProxy(t)?.HideChangeFx()
        }
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnPropertyUpdate; this.oPv);
        this.$xv && (ModelManager_1.ModelManager.KurotatoModel.BattleData.RemoveAllPlayerAttrListen(this.$xv), (0, puerts_1.releaseManualReleaseDelegate)(this.Wxv); this.$xv = void 0)
    }
    SetSavePropertyMap(t)
    {
        this.tZp = t;
        this.LoopScrollView && this.CdC()
    }
    ShowPreview(t)
    {
        this.jgv.clear();
        for (const e of t) this.jgv.set(e.PropertyId, e);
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
            var e = this.cov();
            i = this.LoopScrollView.GetDisplayGridStartIndex();
            s = this.LoopScrollView.GetDisplayGridEndIndex();
            for (let t = Math.max(0, i); t <= s && t < e.length; t++)
            {
                var r = this.LoopScrollView.TryGetCachedData(t);
                r && r.AttrId === e[t].AttrId && r.Value !== e[t].Value && (e[t].JustChanged = !0)
            }
            this.LoopScrollView.RefreshByData(e)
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
        const i = ModelManager_1.ModelManager.KurotatoModel;
        s = void 0 !== this.tZp;
        return ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty().filter(t => t.RoleType === this.f6m).sort((t, e) => t.Priority - e.Priority).map(t =>
        {
            var e = !s && i.IsPropertyLocked(t.Id);
            return {
                AttrId: t.Id,
                Value: this.tZp ? this.tZp[t.Id.toString()] ?? 0 : i.GetPropertyValue(t.Id),
                IsRecommend: !1,
                BaseValue: t.BasicValue,
                IsLocked: e,
                LockedValue: e ? i.GetPropertyLockedValue(t.Id) : 0,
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
    Refresh(e, t, i)
    {
        var s = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(e.AttrId);
        s = (this.SetTextureByPath(s.Icon; this.GetTexture(0)); this.GetText(1).ShowTextNew(s.ShowName); this.GetText(2));
        r = e.IsLocked ?? !1;
        o = e.Preview;
        h = void 0 !== o && void 0 !== o.LockValue;
        if (r) s.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(e.AttrId, e.LockedValue ?? 0));
        else if (h && void 0 !== o && void 0 !== o.LockValue) s.SetText(KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(e.AttrId, o.LockValue));
        else
        {
            let t = KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(e.AttrId, e.Value);
            void 0 === o || StringUtils_1.StringUtils.IsEmpty(o.ValueStr) || (t = t + " " + o.ValueStr);
            s.SetText(t)
        }
        KurotatoUtil_1.KurotatoUtil.ApplyAttrColor(s, e.Value, e.BaseValue, r || h);
        o = i % 2 == 0;
        this.GetSprite(3).SetUIActive(o);
        this.GetSprite(4).SetUIActive(!o);
        s = this.GetSprite(5);
        s.SetChangeColor(o, s.changeColor);
        r = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(ModelManager_1.ModelManager.KurotatoModel.GetRoleId())?.MainProperty;
        this.GetSprite(7).SetUIActive(r?.includes(e.AttrId) ?? !1);
        h = this.GetUiNiagara(6);
        e.JustChanged && h.SetUIActive(!0)
    }
    HideChangeFx()
    {
        this.GetUiNiagara(6)?.SetUIActive(!1)
    }
}
//# sourceMappingURL=KurotatoAttributePanel.js.map
