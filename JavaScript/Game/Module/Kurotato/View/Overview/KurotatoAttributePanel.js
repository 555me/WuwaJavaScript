"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoAttributePanel = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoAttributePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LoopScrollView = void 0, this.f6m = 1, this.tZp = void 0, this.bhv = new Map,
            this.kqe = () => {
                this.f6m = 1 === this.GetExtendToggle(0)
                    .GetToggleState() ? 2 : 1, this.CdC()
            }, this.zb1 = () => {
                UiManager_1.UiManager.OpenView("KurotatoAttributeDetailView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.kqe],
            [3, this.zb1]
        ]
    }
    OnStart() {
        this.edC(), this.R3a(), this.CdC()
    }
    SetSavePropertyMap(t) {
        this.tZp = t, this.LoopScrollView && this.CdC()
    }
    ShowPreview(t) {
        this.bhv.clear();
        for (const i of t) this.bhv.set(i.PropertyId, i.ValueStr);
        this.LoopScrollView && this.CdC()
    }
    ClearPreview() {
        this.bhv.clear(), this.LoopScrollView && this.CdC()
    }
    RefreshAttributeList() {
        if (this.LoopScrollView) {
            var i = this.cov(),
                e = this.LoopScrollView.GetDisplayGridStartIndex(),
                r = this.LoopScrollView.GetDisplayGridEndIndex();
            for (let t = Math.max(0, e); t <= r && t < i.length; t++) {
                var s = this.LoopScrollView.TryGetCachedData(t);
                s && s.AttrId === i[t].AttrId && s.Value !== i[t].Value && (i[t].JustChanged = !0)
            }
            this.LoopScrollView.RefreshByData(i)
        }
    }
    OnCheckBattleChildViewPanelShowCondition() {
        return !1
    }
    edC() {
        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1), this
            .GetItem(2)
            .GetOwner(), () => new AttributeItem)
    }
    R3a() {
        this.GetExtendToggle(0)
            .SetToggleState(1 !== this.f6m ? 1 : 0)
    }
    CdC() {
        this.LoopScrollView.RefreshByData(this.cov())
    }
    cov() {
        return ConfigManager_1.ConfigManager.KurotatoConfig.GetAllProperty()
            .filter(t => t.RoleType === this.f6m)
            .sort((t, i) => t.Priority - i.Priority)
            .map(t => ({
                AttrId: t.Id,
                Value: this.tZp ? this.tZp[t.Id.toString()] ?? 0 : ModelManager_1.ModelManager
                    .KurotatoModel.BattleData.GetPlayerPropertyValue(t.Id),
                IsRecommend: !1,
                BaseValue: t.BasicValue,
                PreviewStr: this.bhv.get(t.Id)
            }))
    }
}
exports.KurotatoAttributePanel = KurotatoAttributePanel;
class AttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UINiagara],
            [7, UE.UISprite]
        ]
    }
    Refresh(t, i, e) {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig.GetPropertyById(t.AttrId),
            r = (this.SetTextureByPath(r.Icon, this.GetTexture(0)), this.GetText(1)
                .ShowTextNew(r.ShowName), this.GetText(2));
        let s = KurotatoUtil_1.KurotatoUtil.GetPropertyShowValue(t.AttrId, t.Value);
        StringUtils_1.StringUtils.IsEmpty(t.PreviewStr) || (s = s + " " + t.PreviewStr), r.SetText(s),
            KurotatoUtil_1.KurotatoUtil.SetAttrValueColor(r, t.Value, t.BaseValue);
        r = e % 2 == 0, this.GetSprite(3)
            .SetUIActive(r), this.GetSprite(4)
            .SetUIActive(!r), e = this.GetSprite(5), e.SetChangeColor(r, e.changeColor), r = ConfigManager_1
            .ConfigManager.KurotatoConfig.GetCharacterById(ModelManager_1.ModelManager.KurotatoModel
            .GetRoleId())
            ?.MainProperty;
        this.GetSprite(7)
            .SetUIActive(r?.includes(t.AttrId) ?? !1), t.JustChanged && this.dov()
    }
    dov() {
        var t = this.GetUiNiagara(6);
        t && (t.SetUIActive(!1), t.SetUIActive(!0))
    }
}
//# sourceMappingURL=KurotatoAttributePanel.js.map
