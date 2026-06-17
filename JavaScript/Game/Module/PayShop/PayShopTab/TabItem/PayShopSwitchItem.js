"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PayShopSwitchItem = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    CommonTabItemBase_1 = require("../../../Common/TabComponent/TabItem/CommonTabItemBase"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
class PayShopSwitchItem extends CommonTabItemBase_1.CommonTabItemBase {
    constructor() {
        super(...arguments), this.l4e = void 0, this.bD = 0, this.hHe = e => {
            1 === e && this.SelectedCallBack(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIExtendToggle],
            [0, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIExtendToggleSpriteTransition],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.hHe]
        ]
    }
    Refresh(e, t, i) {
        this.CurrentData = e, this.OnRefresh(e, t, i), this.GetTabToggle()
            .RootUIComp.SetUIActive(!1), this.GetTabToggle()
            .RootUIComp.SetUIActive(!0)
    }
    OnStart() {
        super.OnStart(), this.GetExtendToggle(1)
            .SetToggleState(0)
    }
    OnBeforeHide() {
        this.UnBindRedDot()
    }
    RegisterViewModule(e) {
        e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence)
            .SetRootItem(e)
    }
    OnSetToggleState(e, t) {
        this.GetExtendToggle(1)
            .SetToggleStateForce(e, t)
    }
    OnRefresh(e, t, i) {
        e.Data && this.UpdateTabIcon(e.Data.GetIcon())
    }
    OnUpdateTabIcon(e) {}
    GetTabToggle() {
        return this.GetExtendToggle(1)
    }
    UpdateView(e, t) {
        var i = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(e, t);
        this.GetText(0)
            .SetText(i ? i.Name : ""), this.RootItem.SetUIActive(!!i && i.Enable), this.qwt(e, t), this.JSl(e,
                t), this.RefreshCountDown(e, t)
    }
    UpdateTitle(e) {
        this.GetText(0)
            .SetText(e)
    }
    qwt(e, t) {
        e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(e, t);
        e && "" !== e.SpriteBgPath && (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e
            .SpriteBgPath), ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.LGUISpriteData_BaseObject,
            e => {
                e && (this.GetUiExtendToggleSpriteTransition(3)
                    .SetStateSprite(3, e), this.GetUiExtendToggleSpriteTransition(3)
                    .SetStateSprite(5, e), this.GetUiExtendToggleSpriteTransition(3)
                    .SetStateSprite(4, e))
            }, 100, this.MemoryTag))
    }
    JSl(e, t) {
        var i = this.GetTexture(4),
            e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(e, t);
        e && "" !== e.TextureBgPath ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e
            .TextureBgPath), this.SetTextureByPath(t, i), i.SetUIActive(!0)) : i.SetUIActive(!1)
    }
    RefreshCountDown(e, t) {
        var i = this.GetItem(5),
            s = this.GetText(6),
            e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabDataByPayShopIdAndTabId(e, t);
        e && (t = e.BeginTime, e = e.EndTime, t <= (t = TimeUtil_1.TimeUtil.GetServerTime())) && t <= e ? (i
                .SetUIActive(!0), e = e - t, t = TimeUtil_1.TimeUtil.GetCountDownTextFormat10(e), s.SetText(t)
                ) : (i.SetUIActive(!1), s.SetText(""))
    }
    BindRedDot(e, t = 0) {
        this.UnBindRedDot();
        var i = this.GetItem(2);
        this.l4e = e, this.bD = t, RedDotController_1.RedDotController.BindRedDot(e, i, void 0, t)
    }
    UnBindRedDot() {
        this.l4e && (RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(2), this.bD), this
            .l4e = void 0, this.bD = 0)
    }
}
exports.PayShopSwitchItem = PayShopSwitchItem;
//# sourceMappingURL=PayShopSwitchItem.js.map
