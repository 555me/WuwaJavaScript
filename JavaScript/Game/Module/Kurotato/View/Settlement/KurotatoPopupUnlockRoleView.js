"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoPopupUnlockRoleView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    KurotatoUtil_1 = require("../../KurotatoUtil");
class KurotatoPopupUnlockRoleView extends UiViewBase_1.UiViewBase { constructor() { super(...arguments), this.qOp =
                    void 0, this.Wke = [], this.nEf = 0, this.dFe = 0, this.Vhv = 0, this.I5t = () => { this
                    .CloseMe() }, this.Hhv = () => { this.jhv(-1) }, this.$hv = () => { this.jhv(
                        1) } } OnRegisterComponent() { this.ComponentRegisterInfos = [
                    [0, UE.UIButtonComponent],
                    [1, UE.SpineSkeletonAnimationComponent],
                    [2, UE.UIText],
                    [3, UE.UIScrollViewWithScrollbarComponent],
                    [4, UE.UIVerticalLayout],
                    [5, UE.UIButtonComponent],
                    [6, UE.UIButtonComponent]
                ], this.BtnBindInfo = [
                    [0, this.I5t],
                    [5, this.Hhv],
                    [6, this.$hv]
                ] } OnStart() { var t = this.OpenParam;
                this.Wke.length = 0, this.Wke.push(...t.RoleIds ?? []), this.nEf = 0 <= t.Index && t.Index < this.Wke
                    .length ? t.Index : 0, this.dFe = this.Wke[this.nEf] ?? 0, this.qOp = new GenericScrollViewNew_1
                    .GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => new SkillInfoItem), this.Esd(), this
                    .U5t(), this.Jlo() } U5t() { if (0 !== this.dFe) { const e = ++this.Vhv; var t = ConfigManager_1
                        .ConfigManager.KurotatoConfig.GetCharacterById(this.dFe),
                        i = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(this.dFe),
                        i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i.GetRoleSkinId()); const r =
                        this.GetSpine(1),
                        s = r.GetOwner()
                        .GetComponentByClass(UE.UIItem.StaticClass()),
                        o = i.SpineParam;
                    this.SetSpineAssetByPath(i.FormationSpineAtlas, i.FormationSpineSkeletonData, r)
                        .then(() => { e === this.Vhv && (r.SetAnimation(0, "idle", !0), s.SetAnchorOffsetX(o[0]), s
                                .SetAnchorOffsetY(o[1]), s.SetUIItemScale(new UE.Vector(o[2], o[2], o[2]))) }), this
                        .GetText(2)
                        .ShowTextNew(t.Name) } } Jlo() { if (0 !== this.dFe) { const e = ConfigManager_1.ConfigManager
                        .KurotatoConfig; var t = e.GetCharacterById(this.dFe),
                        i = KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(t.InitItemIds.flatMap(t => e
                            .GetItemConfigByItemId(t)
                            ?.Effect ?? [])),
                        t = t.InitItemIds.flatMap(t => { t = e.GetItemConfigByItemId(t); return t ? [KurotatoUtil_1
                                .KurotatoUtil.GetCardDesc(t.Desc, t.DescParams)
                            ] : [] }),
                        i = [...i.map(t => t.Text), ...t];
                    this.qOp.RefreshByData(i) } } Esd() { var t = 1 < this.Wke.length;
                this.GetButton(5)
                    ?.RootUIComp.SetUIActive(t), this.GetButton(6)
                    ?.RootUIComp.SetUIActive(t) } jhv(t) { this.Wke.length <= 1 || (this.nEf = (this.nEf + t + this.Wke
                    .length) % this.Wke.length, this.dFe = this.Wke[this.nEf], this.U5t(), this.Jlo()) } } exports
    .KurotatoPopupUnlockRoleView = KurotatoPopupUnlockRoleView;
class SkillInfoItem extends GridProxyAbstract_1.GridProxyAbstract { OnRegisterComponent() { this
            .ComponentRegisterInfos = [
                [0, UE.UIText]
            ] } OnStart() { var t = { UiText: this.GetText(0), ViewType: 0, ReportType: 12 };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t) } Refresh(
        t, i, e) { this.GetText(0)
            .SetText(t) } }
//# sourceMappingURL=KurotatoPopupUnlockRoleView.js.map
