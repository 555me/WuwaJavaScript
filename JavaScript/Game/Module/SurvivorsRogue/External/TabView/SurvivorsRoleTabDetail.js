"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRoleTabDetail = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    DEFAULT_SHOW_ATTRIBUTE_NUM = 4;
class SurvivorsRoleTabDetail extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.u9i = void 0, this.ko_ = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.Yqd.bind(this)]
        ]
    }
    OnStart() {
        this.u9i = new SurvivorsRoleVisionAttribute(this.GetItem(1)), this.u9i.Init();
        var e = {
            UiText: this.GetText(3),
            ViewType: 0,
            ReportType: 10
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    Refresh(e, i = !1, t = DEFAULT_SHOW_ATTRIBUTE_NUM) {
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e),
            s = r.TrialRoleId,
            a = (this.ko_ = e, r.RecommendProperty),
            r = r.PropertyList,
            o = a.slice(0, t);
        if (o.length < t)
            for (const n of r)
                if (!o.includes(n) && (o.push(n), o.length === t)) break;
        a = ModelManager_1.ModelManager.SurvivorsRogueModel.GetRoleDefaultAttributeList(e, o), this.u9i
            ?.Refresh(a, i), r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig
            .GetSurvivorsRoleDefaultEvolve(e);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), r.Describe), this.GetText(0)
            ?.ShowTextNew(ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(s)
                .Name)
    }
    RefreshFourAttr(e, i = !1) {
        this.Refresh(e, i, DEFAULT_SHOW_ATTRIBUTE_NUM)
    }
    Yqd() {
        var e;
        0 !== this.ko_ && (e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(this.ko_),
            UiManager_1.UiManager.OpenView("SurvivorsAttributeDetailView", ModelManager_1.ModelManager
                .SurvivorsRogueModel.GetRoleDefaultAttributeList(this.ko_, e.PropertyList)))
    }
}
exports.SurvivorsRoleTabDetail = SurvivorsRoleTabDetail;
class SurvivorsRoleVisionAttribute extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.AttributeScroller = void 0, this.wqe = void 0, this.PCo = () => {
            return new SurvivorsAttributeItem
        }, this.wqe = e
    }
    Init() {
        this.CreateThenShowByActor(this.wqe.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.AttributeScroller = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.PCo, this
            .GetItem(1)
            .GetOwner())
    }
    Refresh(e, i = !1) {
        this.AttributeScroller.RefreshByData(e, void 0, i)
    }
}
class SurvivorsAttributeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UISprite],
            [6, UE.UIItem]
        ]
    }
    Refresh(e, i, t) {
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetPropertyConfig(e.AttrId);
        this.SetTextByTextId(r.Name), this.SetIcon(r.Icon), this.SetValue(e.Value, r.IsPercent), this
            .SetBgVisible(t % 2 == 0)
    }
    SetIcon(e) {
        this.SetTextureByPath(e, this.GetTexture(4))
    }
    SetValue(e, i = !1) {
        this.GetText(1)
            ?.SetText(i ? (100 * e)
                .toString() + "%" : e.toString())
    }
    SetTextByTextId(e) {
        this.GetText(0)
            ?.ShowTextNew(e)
    }
    SetBgVisible(e) {
        this.GetSprite(5)
            ?.SetUIActive(e)
    }
}
//# sourceMappingURL=SurvivorsRoleTabDetail.js.map
