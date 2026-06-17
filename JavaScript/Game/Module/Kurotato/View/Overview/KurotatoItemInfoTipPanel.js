"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoItemInfoTipPanel = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionToggleItem_1 = require("../../../../Ui/Common/PopupCaptionToggleItem"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoUtil_1 = require("../../KurotatoUtil"),
    KurotatoWeaponTagItem_1 = require("../AttrSelect/KurotatoWeaponTagItem"),
    KurotatoPopupWeaponBuildItem_1 = require("../PopupItemDetail/KurotatoPopupWeaponBuildItem");
class KurotatoItemInfoTipPanel extends UiPanelBase_1.UiPanelBase { constructor() { super(...arguments), this.pdC =
            new PopupCaptionToggleItem_1.PopupCaptionToggleItem, this.BZa = new ActivityFunctionalTypeA_1
            .FunctionalPanelConditionLock, this.mw0 = new KurotatoWeaponTagItem_1.KurotatoWeaponTagItem, this
            .Ihm = void 0, this.XcC = void 0, this.YcC = void 0, this.jlo = void 0, this.f6m = 0, this.KO1 = 0,
            this.I_p = !0, this.E10 = void 0, this.IsOutside = !1, this.IsInHandBook = !1, this.PM0 = (t,
            i) => { this.RefreshBuildInfoByCheckedTags() } } OnRegisterComponent() { this
            .ComponentRegisterInfos = [
                [0, UE.UIText],
                [1, UE.UIText],
                [2, UE.UITexture],
                [3, UE.UIVerticalLayout],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIText],
                [11, UE.UIVerticalLayout],
                [12, UE.UIVerticalLayout],
                [13, UE.UIItem],
                [14, UE.UIItem],
                [15, UE.UIVerticalLayout],
                [16, UE.UIItem],
                [17, UE.UITexture],
                [18, UE.UIItem],
                [19, UE.UIText],
                [20, UE.UISprite],
                [21, UE.UIItem],
                [22, UE.UIItem],
                [23, UE.UIText],
                [24, UE.UIItem]
            ] } async OnBeforeStartAsync() { this.WcC(), this.idC(), this.SdC(), await Promise.all([this.vdC(),
            this.UVm(), this.fw0()
        ]) } WcC() { this.Ihm = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () =>
            new PropertyInfoItem) } async vdC() { this.IsOutside || await this.pdC
            .CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()) } async UVm() { this.IsInHandBook && await this.BZa
            .CreateThenShowByActorAsync(this.GetItem(24)
                .GetOwner()) } idC() { this.XcC = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(11), () => new KurotatoPopupWeaponBuildItem_1
            .KurotatoPopupWeaponBuildItem), this.YcC = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(12), () => new KurotatoPopupWeaponBuildItem_1
            .KurotatoPopupWeaponBuildItem) } async fw0() { this.mw0.IsOutside = this.IsOutside,
                await this.mw0.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner()), this.mw0.SetClickCb(this.PM0) } SdC() { this.jlo =
                new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), () =>
                new SkillItem) } OnStart() { this.pdC.SetUiActive(!
            1) } RefreshBuildInfoByCheckedTags() { var t;
            this.mw0.IsChecked() && (t = this.mw0.GetDataList()) && 0 !== t.length ? (t = t.map(t =>
                    ({ BuildId: t.BuildId, BuildLevel: ModelManager_1.ModelManager.KurotatoModel
                            .GetWeaponBuildLevelByBuildId(t.BuildId) })), this.I_p ? this
                .ShowBuildInfoLeft(t) : this.ShowBuildInfoRight(t)) : this
        .CloseBuildInfo() } ShowBuildInfoLeft(t) { this.XcC.SetActive(!0), this.YcC.SetActive(!1), this
                .XcC.RefreshByData(t) } ShowBuildInfoRight(t) { this.YcC.SetActive(!0), this.XcC
                .SetActive(!1), this.YcC.RefreshByData(t) } CloseBuildInfo() { this.XcC.SetActive(!
                1), this.YcC.SetActive(!1) } Refresh(t, i, e = !0, s = !0, r) { this.f6m = t, this
                .KO1 = i, this.I_p = e, this.E10 = r, this.nOe(s) } nOe(t = !0) { this
                .CloseBuildInfo(), this.mw0.SetChecked(!1), this.KO1 <= 0 || (0 === this.f6m ? this
                    .ydC(t) : this.odC()) } odC() { var t = ConfigManager_1.ConfigManager
                .KurotatoConfig,
                i = t.GetItemConfigByItemId(this.KO1),
                t = t.GetQualityByQuality(i.Quality),
                t = (this.mw0.SetUiActive(!1), this.GetItem(9)
                    .SetUIActive(!StringUtils_1.StringUtils.IsEmpty(i.Tag)), this.GetText(0)
                    .ShowTextNew(i.Name), this.GetText(1)
                    .ShowTextNew(t.QualityName), this.GetText(1)
                    .SetColor(UE.Color.FromHex(t.QualityColor)), this.SetTextureByPath(t
                        .InfoQualityTexture, this.GetTexture(17)), this.SetTextureByPath(i.Icon,
                        this.GetTexture(2)), KurotatoUtil_1.KurotatoUtil.GetItemAttrDisplayList(i
                        .Effect, !1, !1, !0)),
                e = (this.Ihm.RefreshByData(t), KurotatoUtil_1.KurotatoUtil.GetCardDesc(i.Desc, i
                    .DescParams)),
                s = "" !== e;
            this.jlo.RefreshByData(s ? [e] : []), this.GetItem(5)
                ?.SetUIActive(0 < t.length && s), i.Tag && this.GetText(10)
                .ShowTextNew(i.Tag), this.GetItem(18)
                .SetUIActive(!1), this.kra(i.BgDesc), this.IsInHandBook && (e =
                    ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                    .GetActivityData()
                    .GetKurotatoItemData(this.KO1), this.BZa?.SetUiActive(!e.IsUnLock), this
                    .GetSprite(20)
                    ?.SetUIActive(!e.IsUnLock), e.IsUnLock || (t = LevelGeneralCommons_1
                        .LevelGeneralCommons.GetConditionGroupHintText(e.ConditionId), this.BZa
                        ?.SetTextByTextId(t))) } ydC(t = !0) { var i = ConfigManager_1.ConfigManager
                .KurotatoConfig; const e = ModelManager_1.ModelManager.KurotatoModel,
                s = e.GetWeaponDataByIncId(this.KO1); var r = !this.IsOutside && void 0 !== s; const
                o = r ? s.WeaponId : this.KO1; var h = i.GetWeaponConfigByWeaponId(o),
                a = i.GetWeaponGroupConfigByWeaponId(o),
                n = i.GetQualityByQuality(h.Quality),
                l = 0 < a.WeaponBuildIds.length,
                n = (this.mw0.SetUiActive(l), this.GetItem(9)
                    .SetUIActive(!1), this.GetText(0)
                    .ShowTextNew(h.Name), this.GetText(1)
                    .ShowTextNew(n.QualityName), this.GetText(1)
                    .SetColor(UE.Color.FromHex(n.QualityColor)), this.SetTextureByPath(n
                        .InfoQualityTexture, this.GetTexture(17)), this.SetTextureByPath(a.Icon,
                        this.GetTexture(2)), r ? this.KO1 : 0),
                r = KurotatoUtil_1.KurotatoUtil.GetWeaponPropertyDisplayList(h.ShowProperty, o, n),
                u = (h.AttackDes && (u = KurotatoUtil_1.KurotatoUtil.GetCardDesc(h.AttackDes, h
                        .AttackDesParam, o, n, !0), i = i.GetPropertyById(7), r
                .unshift({ Icon: i?.Icon ?? "", Text: u, PropertyId: i?.Id ?? 0 })), this.Ihm
                    .RefreshByData(r), KurotatoUtil_1.KurotatoUtil.GetCardDesc(h.Desc, h.DescParams,
                        o, n)),
                i = "" !== u,
                n = (this.jlo.RefreshByData(i ? [u] : []), this.GetItem(5)
                    ?.SetUIActive(0 < r.length && i), t && this.ShowBuildInfoLeft(a.WeaponBuildIds
                        .map(t => ({ BuildId: t, BuildLevel: e.GetWeaponBuildLevelByBuildId(t) }))),
                    l && this.mw0.Refresh(a.WeaponBuildIds.map(t => ({ BuildId: t, WeaponId: o }))),
                    this.GetItem(18)
                    .SetUIActive(!this.IsOutside || void 0 !== this.E10), this.E10 ?? s
                    ?.PreWaveDealtDamage ?? 0); if (this.GetText(19)
                .SetText(n.toString()), this.kra(h.BgDesc), this.IsInHandBook) { const s =
                    ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController
                    .GetActivityData()
                    .GetKurotatoWeaponData(this.KO1);
                this.BZa?.SetUiActive(!s.IsUnLock), this.GetSprite(20)
                    ?.SetUIActive(!s.IsUnLock), s.IsUnLock || (u = LevelGeneralCommons_1
                        .LevelGeneralCommons.GetConditionGroupHintText(s.ConditionId), this.BZa
                        ?.SetTextByTextId(u)) } } kra(t) { var i = "" === t;
            this.GetItem(21)
                ?.SetUIActive(!i && this.IsInHandBook), this.GetItem(22)
                ?.SetUIActive(!i && this.IsInHandBook), i || LguiUtil_1.LguiUtil.SetLocalTextNew(
                    this.GetText(23), t) } } exports.KurotatoItemInfoTipPanel = KurotatoItemInfoTipPanel;
class PropertyInfoItem extends GridProxyAbstract_1.GridProxyAbstract { OnRegisterComponent() { this
            .ComponentRegisterInfos = [
                [0, UE.UITexture],
                [1, UE.UIText],
                [2, UE.UIText],
                [3, UE.UITexture]
            ] } Refresh(t, i, e) { this.SetTextureByPath(t.Icon, this.GetTexture(0)); var s = ConfigManager_1
            .ConfigManager.KurotatoConfig.GetPropertyById(t.PropertyId),
            s = s ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.ShowName) ?? s.ShowName : "";
        this.GetText(1)
            .SetText(s), this.GetText(2)
            .SetText(t.Text), this.GetTexture(3)
            .SetUIActive(e % 2 == 0) } } class SkillItem extends GridProxyAbstract_1
.GridProxyAbstract { OnRegisterComponent() { this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ] } OnStart() { var t = { UiText: this.GetText(0), ViewType: 0, ReportType: 12 };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t) } Refresh(
        t, i, e) { this.GetText(0)
            .SetText(t) } }
//# sourceMappingURL=KurotatoItemInfoTipPanel.js.map
