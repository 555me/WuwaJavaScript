"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressNewVersionRoleView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    RoleDescribeComponent_1 = require("../../../../Gacha/GachaMainView/RoleDescribeComponent"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    NewPlayerSupportRoleCommonItem_1 = require("../../NewPlayerSupport/View/NewPlayerSupportRoleCommonItem"),
    NewPlayerSupportRoleSpineItem_1 = require("../../NewPlayerSupport/View/NewPlayerSupportRoleSpineItem"),
    ActivityRegressController_1 = require("../ActivityRegressController"),
    ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase"),
    POOL_ITEM_PADDING = 15;
class ActivityRegressNewVersionRoleView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase {
    constructor() {
        super(...arguments), this.d$f = void 0, this.j2e = void 0, this.m$f = void 0, this.f$f = [], this.ebl =
            void 0, this.lOf = new Map, this._Of = void 0, this.hOf = void 0, this.wqo = () => {
                var i = new PoolScrollItem;
                return i.OnClickToggleCallBack = this.g$f, i
            }, this.g$f = (i, e) => {
                i && this.m$f !== i && (this.m$f = i, this.ebl?.SetToggleState(0), this.ebl = e, this.Og())
            }, this.C$f = () => {
                ActivityRegressController_1.ActivityRegressController.OpenGameIntroductionByRoleId(this.m$f
                    .PreviewIdList[0])
            }, this.Wpa = () => {
                var i, e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaPoolConfig(this.m$f.Id),
                    e = ModelManager_1.ModelManager.GachaModel.GetGachaInfo(e.GachaId);
                e ? (i = UiManager_1.UiManager.IsViewOpen("ActivityRegressNewVersionMainView"), UiManager_1
                    .UiManager.OpenView("GachaMainView", e.Id), UiManager_1.UiManager.CloseView(i ?
                        "ActivityRegressNewVersionMainView" : "ActivityRegressMainView"), UiManager_1
                    .UiManager.CloseView("CommonActivityView")) : this.$Oe()
            }, this.wwe = () => {
                var i;
                !this.m$f || (i = this.f$f.indexOf(this.m$f)) <= 0 || (this.d$f?.GetScrollItemByIndex(--i))
                    ?.SelectedToggle()
            }, this.Pwe = () => {
                var i;
                !this.m$f || (i = this.f$f.indexOf(this.m$f)) >= this.f$f.length - 1 || (this.d$f
                        ?.GetScrollItemByIndex(++i))
                    ?.SelectedToggle()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UITexture],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText]
        ], this.BtnBindInfo = [
            [5, this.C$f],
            [6, this.Wpa],
            [3, this.wwe],
            [4, this.Pwe]
        ]
    }
    async OnBeforeStartAsync() {
        this.j2e = new RoleDescribeComponent_1.RoleDescribeComponent;
        var i = this.GetItem(1);
        await this.j2e.CreateThenShowByActorAsync(i.GetOwner()), await ControllerHolder_1.ControllerHolder
            .GachaController.GachaInfoRequestAsync()
    }
    OnStart() {
        super.OnStart(), this.d$f = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(2), this.wqo), this.f$f = ModelManager_1.ModelManager
            .ActivityRegressModel.GetGachaPoolUpPool(), this.d$f.RefreshByData(this.f$f, () => {
                this.d$f?.GetScrollItemByIndex(0)
                    ?.SelectedToggle()
            });
        var i = this.d$f.ContentItem,
            e = i.Width,
            t = i.GetChildComponent(0)
            .GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass())
            .GetWidth() + POOL_ITEM_PADDING;
        e <= t * this.f$f.length && (i.SetAnchorAlign(1, 2), i.SetWidth(t * this.f$f.length))
    }
    Og() {
        var i, e;
        this.m$f && (this.j2e?.Update(this.m$f.PreviewIdList[0]), i = ConfigManager_1.ConfigManager.GachaConfig
            .GetGachaViewInfo(this.m$f.Id)) && (this.SetTextureByPath(i.UnderBgTexturePath, this.GetTexture(
            7)), e = this.m$f.UiType) && (e = ConfigManager_1.ConfigManager.GachaConfig
            .GetGachaViewTypeConfig(e)) && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), e
                .TypeText), this.GetText(9)
            .SetText(this.m$f.Title), e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaPoolConfig(this
                .m$f.Id), (e = ModelManager_1.ModelManager.GachaModel.GetGachaInfo(e.GachaId)) ? 0 !== (e =
                e.GetPoolEndTimeByPoolInfo(this.m$f)) && (e = e - TimeUtil_1.TimeUtil.GetServerTime(), e =
                TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(0), "Text_GachaRemainingTime_Text", e.CountDownText), this.p$f(), this.dOf(i
                    .SpinePrefabResource, 0 < i.TrialRoleId ? i.TrialRoleId : i.Id)) : this.$Oe())
    }
    async dOf(i, e) {
        StringUtils_1.StringUtils.IsBlank(i) ? await this.EOf() : await this.IOf(i, e);
        for (var [t, s] of this.lOf) s.SetUiActive(t === e);
        this._Of?.UpdateByRoleId(e)
    }
    async IOf(i, e) {
        let t = this.lOf.get(e);
        var s;
        t || (t = new NewPlayerSupportRoleSpineItem_1.NewPlayerSupportRoleSpineItem, s = this.GetItem(8),
            await t.CreateThenShowByResourceIdAsync(i, s), this.lOf.set(e, t)), this._Of = t
    }
    async EOf() {
        var i, e;
        this.hOf || (i = new NewPlayerSupportRoleCommonItem_1.NewPlayerSupportRoleCommonItem, e = this.GetItem(
                8), await i.CreateThenShowByResourceIdAsync("UiItem_BaseGachaPool", e), this.hOf = i), this
            ._Of = this.hOf
    }
    p$f() {
        var i;
        this.m$f && ((i = this.f$f.indexOf(this.m$f)) <= 0 ? this.GetButton(3)
            .RootUIComp.SetUIActive(!1) : this.GetButton(3)
            .RootUIComp.SetUIActive(!0), i >= this.f$f.length - 1 ? this.GetButton(4)
            .RootUIComp.SetUIActive(!1) : this.GetButton(4)
            .RootUIComp.SetUIActive(!0))
    }
    $Oe() {
        UiManager_1.UiManager.IsViewOpen("ActivityRegressMainView") && UiManager_1.UiManager.CloseView(
            "ActivityRegressMainView"), UiManager_1.UiManager.IsViewOpen(
            "ActivityRegressNewVersionMainView") && UiManager_1.UiManager.CloseView(
            "ActivityRegressNewVersionMainView")
    }
}
exports.ActivityRegressNewVersionRoleView = ActivityRegressNewVersionRoleView;
class PoolScrollItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.v$f = void 0, this.OnClickToggleCallBack = void 0, this.kqe = () => {
            this.OnClickToggleCallBack?.(this.v$f, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(i, e, t) {
        var s = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(i.Id);
        s && (this.v$f = i, this.SetSpriteByPath(s.TagNotSelectedSpritePath, this.GetSprite(1), !0), this
            .GetText(2)
            .SetText(i.Title))
    }
    SelectedToggle() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1, !0)
    }
}
//# sourceMappingURL=ActivityRegressNewVersionRoleView.js.map
