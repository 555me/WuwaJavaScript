"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballFormationSelectRoleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballFormationSelectRoleItem_1 = require("./PinballFormationSelectRoleItem");
class PinballFormationSelectRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Vlo = [], this.v6C = [], this.RoleScrollView = void 0, this
            .Mke = void 0, this.Klo = void 0, this.UQC = void 0, this.img = void 0, this.kSp = 0, this.ySc =
        () => {
                return new RoleTagItem
            }, this.vtu = () => {
                return new RoleSkillItem
            }, this.FNt = (e, i, t) => {
                this.HLu(e ?? [])
            }, this.cHe = () => {
                var e = new PinballFormationSelectRoleItem_1.PinballFormationSelectRoleItem;
                return e.BindOnStateChangeCallback(this.m3f), e.BindOnCanExecuteChangeCallback(this
                    .CanExecuteChange), e
            }, this.wwe = () => {
                var e = {
                    RoleId: 0 < this.kSp ? this.kSp : void 0,
                    FormationRoleIds: [...ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList]
                };
                UiManager_1.UiManager.OpenView("PinballRoleView", e)
            }, this.Pwe = () => {
                this.Mke?.(ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList), this.CloseMe()
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.m3f = e => {
                var i, t = e.Data.Id;
                0 === e.State ? (ModelManager_1.ModelManager.PinballModel.UnSelectRoleInHandleList(t), i = this
                        .Vlo.indexOf(t), this.RoleScrollView.RefreshGridProxy(i)) : 1 === e.State &&
                    ModelManager_1.ModelManager.PinballModel.SelectRoleInHandleList(t), this.U5t(t), this
                    .UiViewSequence?.PlaySequence("Switch");
                for (const s of ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList) {
                    var r = this.Vlo.indexOf(s);
                    this.RoleScrollView.RefreshGridProxy(r)
                }
                this.P7e()
            }, this.CanExecuteChange = e => {
                return !(0 === e.State && ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList
                    .length >= PinballDefine_1.PINBALL_FORMATION_MAX_SIZE && (ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsById("EditBattleTeamRoleFull"), 1)
                    )
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UILoopScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIMultiTemplateLayout],
            [6, UE.UIItem],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIText],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.wwe],
            [10, this.Pwe],
            [11, this.Jvt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(e
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.RoleScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1),
                this.GetItem(2)
                .GetOwner(), this.cHe), this.Smg(), this.Klo = new GenericLayout_1.GenericLayout(this
                .GetMultiTemplateLayout(5), this.ySc), this.UQC = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.vtu), this
            .GetScrollViewWithScrollbar(7)
            .RootUIComp.SetUIActive(!1)
    }
    Smg() {
        var e = this.GetItem(3);
        e && (this.img = new FilterSortEntrance_1.FilterSortEntrance(e, this.FNt))
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList = []
    }
    OnStart() {
        var e = this.OpenParam;
        this.Mke = e.OnConfirm, this.U5t(e.OpenRole ?? 0), this.img?.UpdateData(56, e.RoleList)
    }
    OnBeforeShow() {
        this.GetButton(9)
            .RootUIComp.SetUIActive(ModelManager_1.ModelManager.PinballModel.IsRoleFunctionOpen()), this.bNd()
    }
    HLu(e) {
        this.Vlo = e, this.v6C = this.OpenParam.RecommendRoleList, this.bNd()
    }
    bNd() {
        var e = [];
        for (const t of this.Vlo) {
            var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(t),
                i = {
                    Type: 1,
                    Id: t,
                    IsRecommend: this.v6C.includes(t),
                    BdId: i.Bd,
                    BottomPlainText: "Lv." + ModelManager_1.ModelManager.PinballModel.GetRoleLevel(t),
                    ClassId: i.PinballClass[0]
                };
            e.push(i)
        }
        this.RoleScrollView?.RefreshByDataAsync(e, !1, !0)
    }
    U5t(i) {
        if (this.kSp = i) {
            this.GetItem(13)
                .SetUIActive(!1);
            var t = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballRoleConfigById(i);
            if (t) {
                var r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RoleId);
                if (r) {
                    this.GetText(12)
                        .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), r.Name);
                    var s = ModelManager_1.ModelManager.PinballModel.GetSelectRoleFormationNumber(i),
                        o = (s ? (r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                                PinballDefine_1.PINBALL_ITEMBASE_NUMBER_RESID + s), this.SetSpriteByPath(r,
                                this.GetSprite(4), !0, void 0, () => {
                                    this.GetSprite(4)
                                        .SetUIActive(!0)
                                })) : this.GetSprite(4)
                            .SetUIActive(!1), []);
                    o.push({
                        Type: 0,
                        ConfigId: t.Bd
                    });
                    for (const n of t.PinballClass) o.push({
                        Type: 1,
                        ConfigId: n
                    });
                    this.Klo?.RefreshByData(o);
                    var a = [];
                    let e = !0;
                    for (const l of t.SkillDisplayList) a.push({
                        IsLeader: 1 === s && e,
                        ConfigId: l
                    }), e = !1;
                    this.GetScrollViewWithScrollbar(7)
                        .RootUIComp.SetUIActive(!0), this.UQC?.RefreshByData(a)
                }
            }
        } else this.GetText(12)
            .SetUIActive(!1), this.GetSprite(4)
            .SetUIActive(!1), this.GetItem(13)
            .SetUIActive(!0)
    }
    P7e() {
        var e = ModelManager_1.ModelManager.PinballModel.SelectRoleHandleList;
        this.GetButton(10)
            .SetSelfInteractive(0 < e.length && e.length <= PinballDefine_1.PINBALL_FORMATION_MAX_SIZE)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (!(e.length < 2 || "Role" !== e[0])) {
            var e = Number.parseInt(e[1], 10);
            if (!(Number.isNaN(e) || e < 0 || e >= this.Vlo.length)) return this.RoleScrollView
                ?.ScrollToGridIndex(e, !1), (e = (this.RoleScrollView?.UnsafeGetGridProxy(e))
                    ?.GetRoleItemToggleRootUiItem()) ? [e, e] : void 0
        }
    }
}
exports.PinballFormationSelectRoleView = PinballFormationSelectRoleView;
class RoleTagItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DQC = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.DQC = new TagIconItem, await this.DQC.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    Refresh(e, i, t) {
        var r;
        0 === e.Type ? (r = ConfigManager_1.ConfigManager.PinballConfig.GetPinballBdConfigById(e.ConfigId),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r.BdName), this.DQC?.RefreshPanel(r.Icon, r
                .BgColor)) : 1 === e.Type && (r = ConfigManager_1.ConfigManager.PinballConfig
            .GetPinballClassConfigById(e.ConfigId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r
                .PinballClassName), this.DQC?.RefreshPanel(r.Icon, r.BgColor))
    }
}
class TagIconItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture]
        ]
    }
    RefreshPanel(e, i) {
        this.SetTextureByPath(e, this.GetTexture(1)), this.GetItem(0)
            .SetColor(UE.Color.FromHex(i))
    }
}
class RoleSkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    Refresh(e, i, t) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballSkillDisplayConfigById(e.ConfigId);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(1), e.Desc, ...e.ValueList), this.GetItem(2)
            ?.SetUIActive(!1))
    }
}
//# sourceMappingURL=PinballFormationSelectRoleView.js.map
